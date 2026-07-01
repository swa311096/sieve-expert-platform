"use client";

import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  DollarSign,
  FolderKanban,
  History,
  Star,
} from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { KpiCard } from "@/components/kpi-card";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  getCurrentContributor,
  getProjectById,
  recordingBlocks,
} from "@/lib/mock-data";
import { usePrototype } from "@/lib/prototype-context";
import {
  contributorStatusClass,
  formatCurrency,
  formatDateTime,
  paymentStatusClass,
  qaDecisionClass,
  sessionStatusClass,
} from "@/lib/status-utils";

export default function ContributorDashboard() {
  const contributor = getCurrentContributor();
  const { sessions, joinedBlockId, acceptedProjectIds } = usePrototype();

  const mySessions = sessions.filter(
    (s) =>
      s.participantAId === contributor.id ||
      s.participantBId === contributor.id
  );

  const nextRecording = joinedBlockId
    ? recordingBlocks.find((b) => b.id === joinedBlockId)
    : null;

  const myProjects = acceptedProjectIds
    .map((id) => getProjectById(id))
    .filter(Boolean);

  const approvedPayments = mySessions.filter(
    (s) => s.paymentStatus === "Approved"
  ).length;
  const waitingOnReview = mySessions.filter(
    (s) => s.status === "Submitted" || s.status === "In QA"
  ).length;

  return (
    <div>
      <PageHeader
        title={`Hi, ${contributor.name.split(" ")[0]}`}
        description="See your projects, upcoming recordings, past sessions, and pay."
        action={
          myProjects.length === 0 ? (
            <Link href="/contributor/applications">
              <Button>
                Apply to a project
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          ) : (
            <Link href="/contributor/projects">
              <Button>
                Go to My Projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          )
        }
      />

      <div className="mb-8 flex flex-wrap items-center gap-3">
        <StatusBadge
          label={`Account: ${contributor.status}`}
          className={contributorStatusClass(contributor.status)}
        />
        <StatusBadge
          label={`Show-up rate: ${contributor.reliabilityScore}%`}
          className="bg-indigo-50 text-indigo-700 border-indigo-200"
        />
        <StatusBadge
          label={`Sessions accepted: ${Math.round(contributor.acceptanceRate * 100)}%`}
          className="bg-emerald-50 text-emerald-700 border-emerald-200"
        />
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          title="My Projects"
          value={myProjects.length}
          subtitle={
            myProjects.length
              ? "Accepted — open to pick a topic"
              : "Apply first to get in"
          }
          icon={FolderKanban}
        />
        <KpiCard
          title="Next Recording"
          value={nextRecording ? 1 : 0}
          subtitle={
            nextRecording
              ? formatDateTime(nextRecording.dateTime)
              : "Nothing scheduled yet"
          }
          icon={Calendar}
        />
        <KpiCard
          title="Sessions Done"
          value={contributor.sessionsCompleted}
          subtitle={
            waitingOnReview
              ? `${waitingOnReview} waiting on review`
              : "All caught up"
          }
          icon={History}
        />
        <KpiCard
          title="Paid Sessions"
          value={approvedPayments}
          subtitle="You get paid after review"
          icon={DollarSign}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <FolderKanban className="h-4 w-4 text-indigo-600" />
              My Projects
            </CardTitle>
            <CardDescription>
              Projects you&apos;ve been accepted into
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {myProjects.length === 0 ? (
              <div className="rounded-lg border border-dashed p-4 text-center text-sm text-muted-foreground">
                <p>You haven&apos;t joined any projects yet.</p>
                <Link href="/contributor/applications" className="mt-2 inline-block text-indigo-600 font-medium">
                  Apply now →
                </Link>
              </div>
            ) : (
              myProjects.map((project) => (
                <div
                  key={project!.id}
                  className="flex items-center justify-between rounded-lg border p-3"
                >
                  <div>
                    <p className="text-sm font-medium">{project!.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatCurrency(project!.payRate)} per 30-min session
                    </p>
                  </div>
                  <Link href={`/contributor/projects/${project!.id}`}>
                    <Button size="sm" variant="outline">Open</Button>
                  </Link>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Calendar className="h-4 w-4 text-indigo-600" />
              Next Recording
            </CardTitle>
            <CardDescription>When you&apos;re scheduled to record next</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {nextRecording ? (
              <div className="rounded-lg border border-indigo-200 bg-indigo-50/50 p-4">
                <p className="font-medium">
                  {getProjectById(nextRecording.projectId)?.name}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {formatDateTime(nextRecording.dateTime)}
                </p>
                <Link href="/contributor/waiting-room">
                  <Button size="sm" className="mt-3">Check in</Button>
                </Link>
              </div>
            ) : (
              <div className="rounded-lg border p-4 text-sm text-muted-foreground">
                <p>No recording scheduled.</p>
                {myProjects.length > 0 && (
                  <Link href="/contributor/projects" className="mt-2 inline-block text-indigo-600 font-medium">
                    Pick a topic and schedule a time →
                  </Link>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <History className="h-4 w-4 text-indigo-600" />
              Past Sessions
            </CardTitle>
            <CardDescription>Review status and whether you&apos;ve been paid</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Session</TableHead>
                  <TableHead>Project</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Review</TableHead>
                  <TableHead>Pay</TableHead>
                  <TableHead className="text-right">Details</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mySessions.slice(0, 6).map((session) => (
                  <TableRow key={session.id}>
                    <TableCell className="font-mono text-xs">
                      <Link
                        href={`/contributor/sessions/${session.id}`}
                        className="text-indigo-600 hover:underline"
                      >
                        {session.id}
                      </Link>
                    </TableCell>
                    <TableCell className="max-w-[180px] truncate text-sm">
                      {getProjectById(session.projectId)?.name}
                    </TableCell>
                    <TableCell>
                      <StatusBadge
                        label={session.status}
                        className={sessionStatusClass(session.status)}
                      />
                    </TableCell>
                    <TableCell>
                      <StatusBadge
                        label={session.qaDecision}
                        className={qaDecisionClass(session.qaDecision)}
                      />
                    </TableCell>
                    <TableCell>
                      <StatusBadge
                        label={session.paymentStatus}
                        className={paymentStatusClass(session.paymentStatus)}
                      />
                    </TableCell>
                    <TableCell className="text-right">
                      <Link href={`/contributor/sessions/${session.id}`}>
                        <Button size="sm" variant="ghost">
                          View
                        </Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <DollarSign className="h-4 w-4 text-indigo-600" />
              Pay
            </CardTitle>
            <CardDescription>You get paid after your session passes review</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg bg-emerald-50 p-4">
              <p className="text-sm text-emerald-800">Total earned (approved)</p>
              <p className="text-2xl font-bold text-emerald-900">
                {formatCurrency(approvedPayments * 42)}
              </p>
            </div>
            <div className="flex items-start gap-3 rounded-lg border p-3">
              <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-600" />
              <div>
                <p className="text-sm font-medium">How pay works</p>
                <p className="text-xs text-muted-foreground">
                  Each approved 30-minute session is paid after review. If a
                  session is rejected, it isn&apos;t paid.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Star className="h-4 w-4 text-indigo-600" />
              Your Track Record
            </CardTitle>
            <CardDescription>Based on showing up and passing review</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-2">
              <span className="text-4xl font-bold">{contributor.reliabilityScore}</span>
              <span className="mb-1 text-muted-foreground">/ 100</span>
            </div>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span>On-time check-ins: 94%</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
                <span>Sessions completed: {contributor.sessionsCompleted}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
