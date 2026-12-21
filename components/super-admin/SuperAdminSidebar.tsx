"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Building2,
    Users,
    BarChart3,
    CreditCard,
    Settings,
    FileText,
    LogOut,
    X,
    Brain,
    Sparkles,
    BookOpen,
    MessageSquare,
    Trophy,
    Quote,
} from "lucide-react";
import { logout } from "@/lib/auth";
import { getUnreadContactSubmissionCount } from "@/lib/actions/super-admin-contact-submissions";

const CONTACT_SUBMISSIONS_HREF = "/super-admin/contact-submissions";

const navigation = [
    { name: "Dashboard", href: "/super-admin", icon: LayoutDashboard },
    { name: "Agencies", href: "/super-admin/agencies", icon: Building2 },
    { name: "Users", href: "/super-admin/users", icon: Users },
    { name: "Analytics", href: "/super-admin/analytics", icon: BarChart3 },
    { name: "AI Usage", href: "/super-admin/analytics/ai", icon: Brain },
    { name: "AI Blogger", href: "/super-admin/ai-blogger", icon: Sparkles },
    { name: "Contact Submissions", href: CONTACT_SUBMISSIONS_HREF, icon: MessageSquare },
    { name: "Blog Management", href: "/super-admin/blogs", icon: BookOpen },
    { name: "Case Studies", href: "/super-admin/case-studies", icon: Trophy },
    // Testimonials are edited in the /admin panel, which accepts the super admin login.
    { name: "Testimonials", href: "/admin#testimonials", icon: Quote },
    { name: "Billing", href: "/super-admin/billing", icon: CreditCard },
    { name: "System Logs", href: "/super-admin/logs", icon: FileText },
    { name: "Settings", href: "/super-admin/settings", icon: Settings },
];

interface SuperAdminSidebarProps {
    isOpen?: boolean;
    onClose?: () => void;
}

export default function SuperAdminSidebar({ isOpen, onClose }: SuperAdminSidebarProps) {
    const pathname = usePathname();
    // Unread website leads, so a lead is noticed even if its email failed.
    // Refreshed on every page change.
    const [unreadLeads, setUnreadLeads] = useState(0);

    useEffect(() => {
        let cancelled = false;
        getUnreadContactSubmissionCount()
            .then((count) => {
                if (!cancelled) setUnreadLeads(count);
            })
            .catch(() => {
                // Leave the last count; the page itself still lists every lead.
            });
        return () => {
            cancelled = true;
        };
    }, [pathname]);

    const handleLogout = async () => {
        await logout();
        window.location.href = "/login";
    };

    const handleNavClick = () => {
        // Close sidebar on mobile after navigation
        if (onClose) onClose();
    };

    return (
        <>
            {/* Mobile backdrop */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    onClick={onClose}
                />
            )}

            {/* Sidebar */}
            <div className={`
                fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border flex flex-col
                transform transition-transform duration-300 ease-in-out
                lg:relative lg:translate-x-0 lg:z-auto
                ${isOpen ? 'translate-x-0' : '-translate-x-full'}
            `}>
                <div className="p-6 flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">Super Admin</h1>
                        <p className="text-muted-foreground text-sm mt-1">System Management</p>
                    </div>
                    {/* Close button on mobile */}
                    <button
                        onClick={onClose}
                        className="lg:hidden p-1.5 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <nav className="flex-1 px-3 space-y-1">
                    {navigation.map((item) => {
                        const Icon = item.icon;
                        const matchesPath = item.href === "/super-admin"
                            ? pathname === "/super-admin"
                            : pathname === item.href || pathname?.startsWith(item.href + "/");
                        // Don't highlight parent if a more specific child nav item matches
                        const hasMoreSpecificMatch = matchesPath && navigation.some(
                            other => other.href !== item.href
                                && other.href.startsWith(item.href + "/")
                                && (pathname === other.href || pathname?.startsWith(other.href + "/"))
                        );
                        const isActive = matchesPath && !hasMoreSpecificMatch;

                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                onClick={handleNavClick}
                                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${isActive
                                    ? "bg-muted text-foreground"
                                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                    }`}
                            >
                                {item.href === CONTACT_SUBMISSIONS_HREF && unreadLeads > 0 ? (
                                    <>
                                        {/* Count on the icon, so the label stays on one line. */}
                                        <span className="relative shrink-0" aria-hidden="true">
                                            <Icon className="w-5 h-5" />
                                            <span className="absolute -top-2 -right-2.5 min-w-[18px] h-[18px] rounded-full bg-red-500 px-1 text-[10px] font-bold leading-[18px] text-center text-white">
                                                {unreadLeads > 99 ? "99+" : unreadLeads}
                                            </span>
                                        </span>
                                        <span>
                                            {item.name}
                                            <span className="sr-only">, {unreadLeads} unread</span>
                                        </span>
                                    </>
                                ) : (
                                    <>
                                        <Icon className="w-5 h-5" />
                                        <span>{item.name}</span>
                                    </>
                                )}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-3">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors w-full"
                    >
                        <LogOut className="w-5 h-5" />
                        <span>Logout</span>
                    </button>
                </div>
            </div>
        </>
    );
}
