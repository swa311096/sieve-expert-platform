"use client";

import {
  Activity,
  CheckCircle2,
  Clock,
  FileVideo,
  Target,
  Users,
  XCircle,
} from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { KpiCard } from "@/components/kpi-card";
import { ProgressBar } from "@/components/progress-bar";
import { StatusBadge } from "@/components/status-badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  TARGET_ACCEPTED_HOURS,
  getAdminKPIs,
  projects,
} from "@/lib/mock-data";
import { usePrototype } from "@/lib/prototype-context";
import { sessionStatusClass } from "@/lib/status-utils";

export default function AdminDashboard() {
  const { sessions } = usePrototype();
  const kpis = getAdminKPIs(sessions);

  const statusBreakdown = [
    { status: "Accepted", count: sessions.filter((s) => s.status === "Accepted").length },
    { status: "In QA", count: sessions.filter((s) => s.status === "In QA" || s.status === "Submitted").length },
    { status: "Rejected", count: sessions.filter((s) => s.status === "Rejected").length },
    { status: "Escalated", count: sessions.filter((s) => s.status === "Escalated").length },
    { status: "Scheduled", count: sessions.filter((s) => s.status === "Scheduled" || s.status === "Matched" || s.status === "Recording").length },
  ];

  const maxProjectHours = Math.max(...projects.map((p) => p.acceptedHours));

  return (
    <div>
      <PageHeader
        title="Operations Dashboard"
        description="30-day program tracking toward 20,000 accepted hours of duplex conversational video."
      />

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <KpiCard title="Applicants" value={kpis.applicants} icon={Users} />
        <KpiCard title="Verified Experts" value={kpis.verifiedContributors} icon={CheckCircle2} />
        <KpiCard title="Active Today" value={kpis.activeContributorsToday} icon={Activity} />
        <KpiCard title="Blocks Scheduled" value={kpis.recordingBlocksScheduled} icon={Clock} />
        <KpiCard title="Sessions Submitted" value={kpis.sessionsSubmitted} icon={FileVideo} />
        <KpiCard title="Sessions Accepted" value={kpis.sessionsAccepted} icon={CheckCircle2} />
        <KpiCard title="Sessions Rejected" value={kpis.sessionsRejected} icon={XCircle} />
        <KpiCard title="QA Queue Size" value={kpis.qaQueueSize} icon={Target} />
      </div>

      <div className="mb-8 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Accepted hours vs. target</CardTitle>
            <CardDescription>
              Program delivery progress · Day 12 of 30
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ProgressBar
              value={kpis.acceptedHours}
              max={TARGET_ACCEPTED_HOURS}
              label="Accepted hours"
            />
            <div className="mt-6 grid grid-cols-3 gap-4">
              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-xs text-muted-foreground">Accepted hours</p>
                <p className="text-xl font-bold">{kpis.acceptedHours.toLocaleString()}</p>
              </div>
              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-xs text-muted-foreground">Gross hours</p>
                <p className="text-xl font-bold">{kpis.grossHours.toLocaleString()}</p>
              </div>
              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-xs text-muted-foreground">Acceptance rate</p>
                <p className="text-xl font-bold">
                  {Math.round(kpis.acceptanceRate * 100)}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>QA status breakdown</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {statusBreakdown.map((item) => (
              <div key={item.status} className="flex items-center justify-between">
                <StatusBadge
                  label={item.status}
                  className={sessionStatusClass(
                    item.status as "Accepted" | "In QA" | "Rejected" | "Escalated" | "Scheduled"
                  )}
                />
                <span className="font-medium">{item.count}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Sessions by project track</CardTitle>
          <CardDescription>Accepted hours progress per project</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          {projects.map((project) => (
            <div key={project.id}>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="font-medium">{project.name}</span>
                <span className="text-muted-foreground">
                  {project.acceptedHours.toLocaleString()} / {project.targetHours.toLocaleString()} hrs
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-indigo-600"
                  style={{
                    width: `${Math.round((project.acceptedHours / maxProjectHours) * 100)}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
