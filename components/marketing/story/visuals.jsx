import { MapPin, MessageCircle, Phone, Sparkles } from "lucide-react";

import CommissionCalculator from "./CommissionCalculator";

// The hero pictures of the story pages (lib/marketing-story.ts). Each shows
// something specific to its topic. Made-up names and figures carry an
// "Example" label; the festive calendar uses real dates.

const rupees = (value) => `₹${value.toLocaleString("en-IN")}`;

function ExampleTag({ className = "" }) {
  return (
    <span className={`rounded-sm border border-white/30 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white/80 ${className}`}>
      Example
    </span>
  );
}

function Panel({ title, example = true, caption, children }) {
  return (
    <figure className="m-0 border border-white/15 bg-[#0b0b0b] p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        {title ? <p className="m-0 text-balance text-sm font-bold uppercase leading-6 tracking-[0.08em] text-white">{title}</p> : <span />}
        {example ? <ExampleTag className="shrink-0" /> : null}
      </div>
      {children}
      {caption ? <figcaption className="mt-4 text-xs leading-5 text-white/60">{caption}</figcaption> : null}
    </figure>
  );
}

// "Ads Manager says 4x. Your bank says 3.1x."
function RoasVisual({ title, spend, attributed, losses }) {
  const lost = losses.reduce((total, loss) => total + loss.amount, 0);
  const kept = attributed - lost;
  const bar = (amount) => `${Math.max(4, Math.round((amount / attributed) * 100))}%`;
  const times = (amount) => `${(amount / spend).toFixed(1)}x`;

  return (
    <Panel title={title} caption={`Ad spend ${rupees(spend)}. ROAS is sales divided by spend.`}>
      <dl className="m-0 mt-5 flex flex-col gap-4">
        <div>
          <dt className="flex justify-between gap-3 text-sm text-white/70">
            <span>What Ads Manager reports</span>
            <span className="font-bold text-white">{times(attributed)}</span>
          </dt>
          <dd className="m-0 mt-1.5 text-lg font-bold text-white">
            {rupees(attributed)}
            <span aria-hidden="true" className="mt-1.5 block h-2 bg-white/70" style={{ width: "100%" }} />
          </dd>
        </div>
        {losses.map((loss) => (
          <div key={loss.label}>
            <dt className="text-sm text-white/70">{loss.label}</dt>
            <dd className="m-0 mt-1.5 text-base text-orange-300">
              − {rupees(loss.amount)}
              <span aria-hidden="true" className="mt-1.5 block h-2 bg-orange-400/70" style={{ width: bar(loss.amount) }} />
            </dd>
          </div>
        ))}
        <div className="border-t border-white/15 pt-4">
          <dt className="flex justify-between gap-3 text-sm text-white/70">
            <span>Sales that stayed sold</span>
            <span className="font-bold text-[#F5EE30]">{times(kept)}</span>
          </dt>
          <dd className="m-0 mt-1.5 font-suifak text-4xl leading-none text-[#F5EE30]">
            {rupees(kept)}
            <span aria-hidden="true" className="mt-2 block h-2 bg-[#F5EE30]" style={{ width: bar(kept) }} />
          </dd>
        </div>
      </dl>
    </Panel>
  );
}

function ClaimsVisual({ title, lines }) {
  return (
    <Panel title={title}>
      <ul className="m-0 mt-5 flex list-none flex-col gap-5 p-0">
        {lines.map((line) => (
          <li key={line.before} className="border-l-2 border-[#F5EE30] pl-4">
            <p className="m-0 text-base text-white/55 line-through decoration-orange-400/80 decoration-2">
              <span className="sr-only">Instead of: </span>
              {line.before}
            </p>
            <p className="m-0 mt-1.5 text-lg font-bold leading-7 text-white">
              <span className="sr-only">We would write: </span>
              {line.after}
            </p>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function SeasonVisual({ title, months }) {
  return (
    <Panel title={title} example={false} caption="Yellow marks the busiest months.">
      <ol className="m-0 mt-5 grid list-none grid-cols-2 gap-px overflow-hidden border border-white/10 bg-white/10 p-0 sm:grid-cols-4">
        {months.map((entry) => (
          <li key={entry.month} className={`min-h-24 p-3 ${entry.busy ? "bg-[#F5EE30] text-black" : "bg-[#0b0b0b] text-white"}`}>
            <p className="m-0 font-suifak text-xl leading-none">{entry.month}</p>
            {entry.events.length ? (
              <ul className="m-0 mt-2 list-none p-0">
                {entry.events.map((event) => (
                  <li key={event} className={`text-[13px] leading-5 sm:text-[11px] sm:leading-4 ${entry.busy ? "text-black/80" : "text-white/70"}`}>
                    {event}
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
      </ol>
    </Panel>
  );
}

function EnquiryVisual({ product, detail, price, message, reply }) {
  return (
    <Panel title="A product, and the message it opens">
      <div className="mt-4">
        <div className="min-w-0">
          <p className="m-0 text-lg font-bold leading-6 text-white">{product}</p>
          <p className="m-0 mt-1 text-sm text-white/60">{detail}</p>
          <p className="m-0 mt-2 font-suifak text-2xl text-[#F5EE30]">{price}</p>
        </div>
      </div>
      <div className="mt-5 flex flex-col gap-2.5 border-t border-white/10 pt-4">
        <p className="m-0 max-w-[85%] self-end rounded-2xl rounded-br-sm bg-[#1f7a4d] px-4 py-2.5 text-sm leading-6 text-white">
          <span className="sr-only">Customer: </span>
          {message}
        </p>
        <p className="m-0 max-w-[85%] self-start rounded-2xl rounded-bl-sm bg-white/10 px-4 py-2.5 text-sm leading-6 text-white">
          <span className="sr-only">Your shop: </span>
          {reply}
        </p>
      </div>
      <p className="m-0 mt-3 flex items-center gap-2 text-xs text-white/60">
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        Every product page gets a WhatsApp button.
      </p>
    </Panel>
  );
}

function MapsVisual({ name, category, hours, actions, searches }) {
  return (
    <Panel title="The listing patients see">
      <div className="mt-4 bg-white p-4 text-black">
        <p className="m-0 text-lg font-bold">{name}</p>
        <p className="m-0 text-sm text-black/60">{category}</p>
        <p className="m-0 mt-1 text-sm text-green-700">{hours}</p>
        <ul className="m-0 mt-3 flex list-none flex-wrap gap-2 p-0">
          {actions.map((action, index) => (
            <li key={action} className="flex items-center gap-1.5 bg-black/[0.06] px-3 py-1.5 text-xs font-bold text-black/60">
              {index === 0 ? <Phone className="h-3.5 w-3.5" aria-hidden="true" /> : <MapPin className="h-3.5 w-3.5" aria-hidden="true" />}
              {action}
            </li>
          ))}
        </ul>
      </div>
      <p className="m-0 mt-5 text-xs font-bold uppercase tracking-[0.16em] text-white/60">Searches it should show up for</p>
      <ul className="m-0 mt-2 list-none p-0">
        {searches.map((search) => (
          <li key={search} className="border-b border-white/10 py-2 text-sm text-white last:border-b-0">
            {search}
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function HooksVisual({ title, hooks }) {
  return (
    <Panel title={title}>
      <ul className="m-0 mt-4 list-none p-0">
        {hooks.map((item, index) => (
          <li
            key={item.hook}
            className={`flex items-center justify-between gap-4 border-b border-white/10 py-4 last:border-b-0 ${item.winner ? "text-[#F5EE30]" : "text-white"}`}
          >
            <span>
              <span className="flex flex-wrap gap-x-2 gap-y-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white/60">
                <span className="whitespace-nowrap">Opening line {index + 1}</span>
                {item.winner ? <span className="whitespace-nowrap bg-[#F5EE30] px-1.5 py-0.5 text-black">Cheapest chat</span> : null}
              </span>
              <span className="mt-1 block text-lg font-bold leading-6">“{item.hook}”</span>
            </span>
            <span className="shrink-0 text-right text-lg font-bold tabular-nums">{item.result}</span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function BudgetVisual({ title, total, channels }) {
  const tones = ["bg-[#F5EE30]", "bg-white/80", "bg-white/35"];
  const bar = (key) => (
    <div className="flex h-9 overflow-hidden" aria-hidden="true">
      {channels.map((channel, index) => (
        <span key={channel.name} className={tones[index % tones.length]} style={{ width: `${channel[key]}%` }} />
      ))}
    </div>
  );

  return (
    <Panel title={title} caption={`A ${rupees(total)} monthly budget, moved after four weeks of results.`}>
      <p className="m-0 mt-5 text-xs font-bold uppercase tracking-[0.16em] text-white/60">Week 1</p>
      <div className="mt-2">{bar("before")}</div>
      <p className="m-0 mt-4 text-xs font-bold uppercase tracking-[0.16em] text-white/60">Week 5</p>
      <div className="mt-2">{bar("after")}</div>
      <ul className="m-0 mt-5 flex list-none flex-col gap-2.5 p-0">
        {channels.map((channel, index) => (
          <li key={channel.name} className="flex items-start gap-3 text-sm leading-6">
            <span aria-hidden="true" className={`mt-2 h-2.5 w-2.5 shrink-0 ${tones[index % tones.length]}`} />
            <span className="text-white/75">
              <span className="font-bold text-white">
                {channel.name} {channel.before}% → {channel.after}%
              </span>{" "}
              {channel.note}
            </span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function AnswerVisual({ question, answer, sources }) {
  return (
    <Panel title="What a buyer asks an AI">
      <p className="m-0 mt-4 ml-auto max-w-[85%] w-fit rounded-2xl rounded-br-sm bg-white px-4 py-2.5 text-sm font-medium text-black">
        {question}
      </p>
      <div className="mt-4 flex gap-3">
        <Sparkles className="mt-1 h-5 w-5 shrink-0 text-[#F5EE30]" aria-hidden="true" />
        <div>
          <p className="m-0 text-sm leading-6 text-white sm:text-base sm:leading-7">{answer}</p>
          <p className="m-0 mt-3 text-xs font-bold uppercase tracking-[0.16em] text-white/60">Sources</p>
          <ul className="m-0 mt-1 list-none p-0">
            {sources.map((source) => (
              <li key={source} className="text-sm text-white/70">
                {source}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Panel>
  );
}

export default function StoryVisualPanel({ visual }) {
  switch (visual.type) {
    case "roas":
      return <RoasVisual {...visual} />;
    case "claims":
      return <ClaimsVisual {...visual} />;
    case "season":
      return <SeasonVisual {...visual} />;
    case "enquiry":
      return <EnquiryVisual {...visual} />;
    case "maps":
      return <MapsVisual {...visual} />;
    case "commission":
      return <CommissionCalculator {...visual} />;
    case "hooks":
      return <HooksVisual {...visual} />;
    case "budget":
      return <BudgetVisual {...visual} />;
    case "answer":
      return <AnswerVisual {...visual} />;
    default:
      return null;
  }
}
