import Link from "next/link";
import {
  ArrowRight,
  ClipboardCheck,
  Shield,
  Users,
  Video,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ProgressBar } from "@/components/progress-bar";
import { TARGET_ACCEPTED_HOURS } from "@/lib/mock-data";

const roles = [
  {
    href: "/contributor",
    title: "Expert Portal",
    description:
      "Apply to projects, pick a conversation topic, schedule a session, and record with a partner.",
    icon: Users,
    color: "text-indigo-600 bg-indigo-50",
    cta: "Enter as Expert",
  },
  {
    href: "/admin",
    title: "Admin Portal",
    description:
      "Monitor delivery, manage experts and projects, run matching, and track sessions.",
    icon: Shield,
    color: "text-emerald-600 bg-emerald-50",
    cta: "Enter as Admin",
  },
  {
    href: "/qa",
    title: "QA Reviewer Portal",
    description:
      "Review submitted sessions, complete checklists, annotate conversations, and accept or reject.",
    icon: ClipboardCheck,
    color: "text-violet-600 bg-violet-50",
    cta: "Enter as QA Reviewer",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-indigo-50/40">
      <header className="border-b bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <Video className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold">Sieve</p>
              <p className="text-xs text-muted-foreground">
                Expert platform · 20,000 accepted hours target
              </p>
            </div>
          </div>
          <Link href="/contributor/recording">
            <Button variant="outline" size="sm">View Demo Flow</Button>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <section className="mb-12 max-w-3xl">
          <p className="mb-3 text-sm font-medium text-indigo-600">
            Clickable Prototype
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Sieve expert platform
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            One workflow connecting expert applications, 30-minute two-person
            video sessions, QA review, and accepted-hour delivery. Select a
            role to explore the platform.
          </p>
        </section>

        <section className="mb-12 rounded-2xl border bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-semibold">Program delivery snapshot</h2>
              <p className="text-sm text-muted-foreground">
                Mock program progress toward 20,000 accepted hours
              </p>
            </div>
            <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
              Day 12 of 30
            </span>
          </div>
          <ProgressBar value={6686} max={TARGET_ACCEPTED_HOURS} />
          <div className="mt-6 grid gap-4 sm:grid-cols-4">
            {[
              { label: "Accepted hours", value: "6,686" },
              { label: "Sessions submitted", value: "412" },
              { label: "QA acceptance rate", value: "86.4%" },
              { label: "Active experts", value: "142" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-lg bg-slate-50 p-4">
                <p className="text-xs text-muted-foreground">{stat.label}</p>
                <p className="mt-1 text-xl font-semibold">{stat.value}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-3">
          {roles.map((role) => (
            <Link key={role.href} href={role.href} className="group">
              <Card className="h-full transition-all hover:border-indigo-200 hover:shadow-md">
                <CardHeader>
                  <div
                    className={`mb-2 flex h-11 w-11 items-center justify-center rounded-xl ${role.color}`}
                  >
                    <role.icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="group-hover:text-indigo-700">
                    {role.title}
                  </CardTitle>
                  <CardDescription>{role.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <span className="inline-flex items-center text-sm font-medium text-indigo-600">
                    {role.cta}
                    <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </section>

        <section className="mt-12 rounded-2xl border border-dashed bg-white/60 p-6">
          <h3 className="font-semibold">End-to-end workflow</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Expert applies → verified → joins project → picks a topic → schedules
            a time → checks in → matched → records → submission → QA review →
            accept/reject/escalate → payment update
          </p>
        </section>
      </main>
    </div>
  );
}
