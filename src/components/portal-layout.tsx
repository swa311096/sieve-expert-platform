"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  ClipboardCheck,
  FileText,
  FolderKanban,
  Home,
  LayoutDashboard,
  Mic,
  User,
  Users,
  Video,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { Role } from "@/lib/types";

interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const navByRole: Record<Role, { title: string; subtitle: string; items: NavItem[] }> = {
  contributor: {
    title: "Expert Portal",
    subtitle: "Record conversations and get paid",
    items: [
      { href: "/contributor", label: "Home", icon: LayoutDashboard },
      { href: "/contributor/applications", label: "Applications", icon: FileText },
      { href: "/contributor/profile", label: "Profile", icon: User },
      { href: "/contributor/projects", label: "My Projects", icon: FolderKanban },
      { href: "/contributor/blocks", label: "Schedule", icon: Calendar },
      { href: "/contributor/waiting-room", label: "Waiting Room", icon: Video },
      { href: "/contributor/recording", label: "Recording", icon: Mic },
    ],
  },
  admin: {
    title: "Admin / Ops Portal",
    subtitle: "Project Operations & Delivery",
    items: [
      { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
      { href: "/admin/applications", label: "Applications", icon: FileText },
      { href: "/admin/contributors", label: "Experts", icon: Users },
      { href: "/admin/projects", label: "Projects", icon: FolderKanban },
      { href: "/admin/blocks", label: "Blocks & Matching", icon: Calendar },
      { href: "/admin/sessions", label: "Sessions", icon: Video },
    ],
  },
  qa: {
    title: "QA Reviewer Portal",
    subtitle: "Annotation & Quality Assurance",
    items: [
      { href: "/qa", label: "Review Queue", icon: ClipboardCheck },
    ],
  },
};

export function PortalLayout({
  role,
  children,
}: {
  role: Role;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const config = navByRole[role];

  return (
    <div className="flex min-h-screen bg-slate-50/80">
      <aside className="fixed inset-y-0 z-30 hidden w-64 flex-col border-r bg-white lg:flex">
        <div className="border-b px-5 py-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Sieve
          </p>
          <h2 className="mt-1 text-sm font-semibold">{config.title}</h2>
          <p className="text-xs text-muted-foreground">{config.subtitle}</p>
        </div>
        <nav className="flex-1 space-y-1 p-3">
          {config.items.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== `/${role}` && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t p-3">
          <Link href="/">
            <Button variant="outline" className="w-full justify-start">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Switch Role
            </Button>
          </Link>
        </div>
      </aside>

      <div className="flex flex-1 flex-col lg:pl-64">
        <header className="sticky top-0 z-20 border-b bg-white/90 backdrop-blur lg:hidden">
          <div className="flex items-center justify-between px-4 py-3">
            <div>
              <p className="text-xs font-semibold text-indigo-600">Sieve</p>
              <p className="text-sm font-medium">{config.title}</p>
            </div>
            <Link href="/">
              <Button variant="ghost" size="sm">
                <Home className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="flex gap-1 overflow-x-auto border-t px-2 py-2">
            {config.items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium",
                  pathname === item.href || pathname.startsWith(item.href)
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-muted-foreground"
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </header>

        <main className="flex-1 p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
