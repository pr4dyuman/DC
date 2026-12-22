"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { MARKETING_EVENTS, trackMarketingEvent } from "@/lib/marketing-analytics";
import {
  MARKETING_CONTACT_BUDGETS,
  MARKETING_CONTACT_NOT_SURE,
  MARKETING_CONTACT_PLAN_INTENT,
  MARKETING_CONTACT_SERVICES,
  getMarketingContactMessage,
  getMarketingContactService,
  getMarketingContactServiceOptionLabel,
  normaliseMarketingContactLink,
} from "@/lib/marketing-contact";
import {
  getMarketingTemplateCatalogEntry,
  getTemplateContactMessage,
} from "@/lib/marketing-templates-catalog";

const fieldClass =
  "w-full bg-transparent border-b border-white/30 pb-3 text-white text-[15px] md:text-[16px] placeholder:text-white/50 outline-none focus:border-[#F5EE30] focus-visible:ring-2 focus-visible:ring-[#F5EE30]/40 transition-colors duration-300";
// Dropdowns look like the text fields; options get a dark list on Windows.
const selectClass = `${fieldClass} cursor-pointer appearance-none pr-8 [&>option]:bg-[#111] [&>option]:text-white`;
const labelClass = "block text-[14px] md:text-[15px] font-bold uppercase mb-3 tracking-wide";

function SelectChevron() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="pointer-events-none absolute right-1 top-1 h-4 w-4 text-white/60">
      <path d="M5 7.5 10 12.5 15 7.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Spam protection (see lib/contact-spam.ts and doc/contact-form.md). The
// page fetches a signed token when it loads and sends it with the form.
// A form sent sooner than this after the token arrived waits the rest, so
// fast autofill is never mistaken for a bot.
const FORM_TOKEN_MIN_AGE_MS = 2500;
const FORM_TOKEN_RETRY_DELAYS_MS = [5000, 15000];
// Cloudflare Turnstile captcha: shown only once its site key is set.
const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";
// Never hold a message back for longer than this waiting for the captcha;
// without its token the server still saves the message (under Spam).
const TURNSTILE_MAX_WAIT_MS = 20000;
const TURNSTILE_SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

let turnstileScriptPromise;

function loadTurnstileScript() {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (!turnstileScriptPromise) {
    turnstileScriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = TURNSTILE_SCRIPT_SRC;
      script.async = true;
      script.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error("Turnstile missing")));
      script.onerror = () => {
        turnstileScriptPromise = undefined;
        reject(new Error("Turnstile failed to load"));
      };
      document.head.appendChild(script);
    });
  }
  return turnstileScriptPromise;
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export default function ContactForm({ className = "mt-16 md:mt-20" }) {
  const [toast, setToast] = useState({ show: false, message: "", isSuccess: true });
  const [buttonTransform, setButtonTransform] = useState({ x: 0, y: 0 });

  const templateRequestRef = useRef(null);
  const enquiryRef = useRef(null);
  const formTokenRef = useRef({ token: null, receivedAt: 0 });
  const turnstileContainerRef = useRef(null);
  const turnstileWidgetRef = useRef(null);
  const turnstileTokenRef = useRef("");
  // When the form started waiting for a captcha token (page load, expiry).
  const turnstileWaitStartRef = useRef(0);
  // "off" (no site key), "on", or "unavailable" (did not load or errored).
  const [turnstileState, setTurnstileState] = useState(TURNSTILE_SITE_KEY ? "on" : "off");

  const fetchFormToken = useCallback(async () => {
    try {
      const response = await fetch("/api/contact-dc/token", { cache: "no-store" });
      const data = await response.json();
      if (typeof data?.token === "string") {
        formTokenRef.current = { token: data.token, receivedAt: Date.now() };
        return true;
      }
    } catch {
      // Retried below; the form still works without a token.
    }
    return false;
  }, []);

  useEffect(() => {
    let cancelled = false;
    const timers = [];
    const tryFetch = async (attempt) => {
      if (cancelled || (await fetchFormToken()) || cancelled) return;
      const delay = FORM_TOKEN_RETRY_DELAYS_MS[attempt];
      if (delay) timers.push(setTimeout(() => tryFetch(attempt + 1), delay));
    };
    tryFetch(0);
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [fetchFormToken]);

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY) return undefined;
    let cancelled = false;
    turnstileWaitStartRef.current = Date.now();
    loadTurnstileScript()
      .then((turnstile) => {
        if (cancelled || !turnstileContainerRef.current || turnstileWidgetRef.current) return;
        turnstileWidgetRef.current = turnstile.render(turnstileContainerRef.current, {
          sitekey: TURNSTILE_SITE_KEY,
          theme: "dark",
          appearance: "interaction-only",
          action: "contact",
          callback: (token) => {
            turnstileTokenRef.current = token;
          },
          "expired-callback": () => {
            turnstileTokenRef.current = "";
            turnstileWaitStartRef.current = Date.now();
          },
          "error-callback": () => {
            turnstileTokenRef.current = "";
            setTurnstileState("unavailable");
          },
        });
      })
      .catch(() => {
        if (!cancelled) setTurnstileState("unavailable");
      });
    return () => {
      cancelled = true;
      if (turnstileWidgetRef.current && window.turnstile) {
        window.turnstile.remove(turnstileWidgetRef.current);
      }
      turnstileWidgetRef.current = null;
    };
  }, []);

  const resetTurnstile = () => {
    turnstileTokenRef.current = "";
    turnstileWaitStartRef.current = Date.now();
    if (turnstileWidgetRef.current && window.turnstile) {
      window.turnstile.reset(turnstileWidgetRef.current);
    }
  };

  const {
    register,
    handleSubmit,
    reset,
    getValues,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      message: "",
      companyName: "",
      service: "",
      budget: "",
      siteUrl: "",
      website: "",
    },
    mode: "onChange",
  });

  // Links can say what the visitor wants, and the message starts with it:
  // /contact?service=<slug> from a service page, ?intent=plan from the
  // homepage, and ?template=<slug>[&intent=customise] from /templates.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const service = getMarketingContactService(params.get("service"));
    const wantsPlan = params.get("intent") === MARKETING_CONTACT_PLAN_INTENT;
    let message;

    if (service || wantsPlan) {
      message = getMarketingContactMessage(service?.slug, params.get("intent"));
      enquiryRef.current = {
        service: service?.slug,
        intent: wantsPlan ? MARKETING_CONTACT_PLAN_INTENT : undefined,
      };
    } else {
      const intent = params.get("intent") === "customise" ? "customise" : "buy";
      const entry = getMarketingTemplateCatalogEntry(params.get("template"));
      message = getTemplateContactMessage(entry?.slug, intent);
      if (message) {
        templateRequestRef.current = { template: entry?.slug || "any", intent };
      }
    }

    if (message && !getValues("message")) {
      setValue("message", message, { shouldDirty: true });
    }
    if (service && !getValues("service")) {
      setValue("service", service.slug, { shouldDirty: true });
    }
  }, [getValues, setValue]);

  const showToast = (message, isSuccess = true) => {
    setToast({ show: true, message, isSuccess });
    setTimeout(() => {
      setToast({ show: false, message: "", isSuccess: true });
    }, 5000);
  };

  const handleMouseMove = () => {
    const intensity = 4;
    const x = (Math.random() - 0.5) * intensity;
    const y = (Math.random() - 0.5) * intensity;
    setButtonTransform({ x, y });
  };

  const handleMouseLeave = () => {
    setButtonTransform({ x: 0, y: 0 });
  };

  const onSubmit = async (data) => {
    // While the captcha is still checking (or waiting for a tick), ask the
    // visitor to wait. If it failed to load, or takes too long, send anyway:
    // the server keeps the message.
    if (
      turnstileState === "on" &&
      !turnstileTokenRef.current &&
      Date.now() - turnstileWaitStartRef.current < TURNSTILE_MAX_WAIT_MS
    ) {
      showToast("Please wait a moment for the security check below the message (tick its box if it shows one), then press Send again.", false);
      return;
    }

    try {
      if (!formTokenRef.current.token) await fetchFormToken();
      const tokenAge = Date.now() - formTokenRef.current.receivedAt;
      if (formTokenRef.current.token && tokenAge < FORM_TOKEN_MIN_AGE_MS) {
        await wait(FORM_TOKEN_MIN_AGE_MS - tokenAge);
      }

      const response = await fetch("/api/contact-dc", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...data,
          formToken: formTokenRef.current.token,
          turnstileToken: turnstileTokenRef.current || undefined,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        resetTurnstile();
        throw new Error(result.error || "Something went wrong");
      }

      // A fresh token and captcha for a second message.
      formTokenRef.current = { token: null, receivedAt: 0 };
      fetchFormToken();
      resetTurnstile();

      showToast(result.message || "Your message has been sent successfully!", true);
      trackMarketingEvent(MARKETING_EVENTS.contactFormSubmitted, {
        source: "contact_page",
        hasCompanyName: Boolean(data.companyName),
        hasPhone: Boolean(data.phone),
        template: templateRequestRef.current?.template,
        templateIntent: templateRequestRef.current?.intent,
        service: data.service || enquiryRef.current?.service,
        intent: enquiryRef.current?.intent,
        budget: data.budget || undefined,
        hasSiteUrl: Boolean(data.siteUrl),
      });
      reset();
    } catch (error) {
      console.error("Submission error:", error);
      showToast(error.message || "Failed to send message. Please try again.", false);
    }
  };

  return (
    <>
      {toast.show && (
        <div
          role={toast.isSuccess ? "status" : "alert"}
          aria-live={toast.isSuccess ? "polite" : "assertive"}
          className={`fixed top-5 right-5 z-[1000] px-6 py-4 rounded shadow-lg flex items-center transition-all transform duration-300 ${toast.isSuccess ? "bg-[#4CAF50]" : "bg-[#ff3333]"}`}
        >
          {toast.message}
        </div>
      )}

      <form className={`scroll-mt-6 ${className}`} id="contact-form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
        </div>
        <div className="grid md:grid-cols-2 gap-x-8 gap-y-10">
          <div>
            <label htmlFor="contact-full-name" className="block text-[14px] md:text-[15px] font-bold uppercase mb-3 tracking-wide">
              YOUR NAME
            </label>
            <input
              id="contact-full-name"
              type="text"
              placeholder="e.g., John Doe"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "contact-full-name-error" : undefined}
              className={fieldClass}
              {...register("fullName", {
                required: "Name is required",
                minLength: { value: 2, message: "Name must be at least 2 characters" },
                pattern: { value: /^[A-Za-z\s]+$/, message: "Name should only contain letters" },
              })}
            />
            {errors.fullName && (
              <p id="contact-full-name-error" role="alert" className="text-[#ff3333] text-xs mt-2">
                {errors.fullName.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-email" className="block text-[14px] md:text-[15px] font-bold uppercase mb-3 tracking-wide">
              EMAIL
            </label>
            <input
              id="contact-email"
              type="email"
              placeholder="e.g., johndoe@mail.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              className={fieldClass}
              {...register("email", {
                required: "Email is required",
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Please enter a valid email address" },
              })}
            />
            {errors.email && (
              <p id="contact-email-error" role="alert" className="text-[#ff3333] text-xs mt-2">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-phone" className="block text-[14px] md:text-[15px] font-bold uppercase mb-3 tracking-wide">
              PHONE
            </label>
            <input
              id="contact-phone"
              type="tel"
              placeholder="e.g., +91-9876543210"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "contact-phone-error" : undefined}
              className={fieldClass}
              {...register("phone", {
                required: "Phone number is required",
                pattern: { value: /^[0-9+\-\s]+$/, message: "Invalid characters in phone number" },
                validate: (value) => {
                  const digits = (value || "").replace(/\D/g, "");
                  return (digits.length >= 10 && digits.length <= 13) || "Phone number must be 10-13 digits";
                },
              })}
            />
            {errors.phone && (
              <p id="contact-phone-error" role="alert" className="text-[#ff3333] text-xs mt-2">
                {errors.phone.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-company-name" className="block text-[14px] md:text-[15px] font-bold uppercase mb-3 tracking-wide">
              COMPANY NAME
            </label>
            <input
              id="contact-company-name"
              type="text"
              placeholder="e.g., Digital Corvids"
              aria-invalid={Boolean(errors.companyName)}
              aria-describedby={errors.companyName ? "contact-company-name-error" : undefined}
              className={fieldClass}
              {...register("companyName", {
                minLength: { value: 2, message: "Company name must be at least 2 characters" },
              })}
            />
            {errors.companyName && (
              <p id="contact-company-name-error" role="alert" className="text-[#ff3333] text-xs mt-2">
                {errors.companyName.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-service" className={labelClass}>
              WHAT DO YOU NEED?
            </label>
            <div className="relative">
              <select id="contact-service" className={selectClass} {...register("service")}>
                <option value="">Choose a service (optional)</option>
                {MARKETING_CONTACT_SERVICES.map((service) => (
                  <option key={service.slug} value={service.slug}>
                    {getMarketingContactServiceOptionLabel(service)}
                  </option>
                ))}
                <option value={MARKETING_CONTACT_NOT_SURE}>Not sure yet</option>
              </select>
              <SelectChevron />
            </div>
          </div>

          <div>
            <label htmlFor="contact-budget" className={labelClass}>
              MONTHLY BUDGET
            </label>
            <div className="relative">
              <select id="contact-budget" className={selectClass} aria-describedby="contact-budget-hint" {...register("budget")}>
                <option value="">Choose a range (optional)</option>
                {MARKETING_CONTACT_BUDGETS.map((budget) => (
                  <option key={budget.value} value={budget.value}>
                    {budget.label}
                  </option>
                ))}
              </select>
              <SelectChevron />
            </div>
            <p id="contact-budget-hint" className="mt-2 text-xs text-white/50">Ad spend plus our fee.</p>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="contact-site-url" className={labelClass}>
              WEBSITE OR AMAZON STORE LINK
            </label>
            <input
              id="contact-site-url"
              type="text"
              inputMode="url"
              autoComplete="url"
              placeholder="e.g., yourstore.com (optional)"
              aria-invalid={Boolean(errors.siteUrl)}
              aria-describedby={errors.siteUrl ? "contact-site-url-error" : undefined}
              className={fieldClass}
              {...register("siteUrl", {
                validate: (value) =>
                  !value?.trim() ||
                  Boolean(normaliseMarketingContactLink(value)) ||
                  "Enter a link, e.g. yourstore.com or amazon.in/…",
              })}
            />
            {errors.siteUrl && (
              <p id="contact-site-url-error" role="alert" className="text-[#ff3333] text-xs mt-2">
                {errors.siteUrl.message}
              </p>
            )}
          </div>

          <div className="md:col-span-2">
            <label htmlFor="contact-message" className="block text-[14px] md:text-[15px] font-bold uppercase mb-3 tracking-wide">
              MESSAGE
            </label>
            <div className="relative border-b border-white/30">
              <textarea
                id="contact-message"
                placeholder="e.g., I would like to discuss..."
                rows="4"
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "contact-message-error" : undefined}
                className="w-full bg-transparent pb-3 text-white text-[15px] md:text-[16px] placeholder:text-white/50 outline-none transition-colors duration-300 resize-none pr-24 md:pr-32 lg:pr-24 focus:border-transparent focus-visible:ring-2 focus-visible:ring-[#F5EE30]/40"
                {...register("message", {
                  required: "Message is required",
                  minLength: { value: 10, message: "Please enter a detailed message (at least 10 characters)" },
                })}
              />

              <button
                type="submit"
                aria-label="Send contact message"
                disabled={isSubmitting}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className={`absolute right-0 bottom-0 w-24 h-24 md:w-32 md:h-32 rounded-full bg-white text-black flex items-center justify-center 
                  hover:bg-[#F5EE30] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5EE30] transition-colors duration-300 shadow-lg z-20
                  ${isSubmitting ? "opacity-70 cursor-not-allowed" : "cursor-pointer"}
                  [--tx:0%] md:[--tx:12%] lg:[--tx:20%] [--ty:0%] lg:[--ty:50%]`}
                style={{
                  transform: `translate(calc(var(--tx) + ${buttonTransform.x}px), calc(var(--ty) + ${buttonTransform.y}px))`,
                }}
                title="Send Message"
              >
                {isSubmitting ? (
                  <div className="w-6 h-6 border-2 border-black border-t-transparent rounded-full animate-spin">
                    <span className="sr-only">Sending message</span>
                  </div>
                ) : (
                  <span className="font-bold text-lg md:text-xl tracking-wider">SEND</span>
                )}
              </button>
            </div>
            {errors.message && (
              <p id="contact-message-error" role="alert" className="text-[#ff3333] text-xs mt-2">
                {errors.message.message}
              </p>
            )}
          </div>
          {turnstileState !== "off" && (
            // Cloudflare Turnstile: invisible unless it needs the visitor to
            // tick a box. Kept clear of the round Send button.
            <div className="md:col-span-2 mt-4 md:mt-8" ref={turnstileContainerRef} />
          )}
        </div>
      </form>
    </>
  );
}
