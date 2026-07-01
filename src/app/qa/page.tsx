"use client";

import Link from "next/link";
import { PageHeader } from "@/components/page-header";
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
  CURRENT_QA_REVIEWER_ID,
  getProjectById,
  getScenarioById,
  qaReviewers,
} from "@/lib/mock-data";
import { usePrototype } from "@/lib/prototype-context";
import { formatDateTime, sessionStatusClass } from "@/lib/status-utils";

export default function QAQueuePage() {
  const { sessions } = usePrototype();
  const reviewer = qaReviewers.find((r) => r.id === CURRENT_QA_REVIEWER_ID);

  const queue = sessions.filter(
    (s) =>
      (s.status === "In QA" ||
        s.status === "Submitted" ||
        s.qaReviewerId === CURRENT_QA_REVIEWER_ID) &&
      s.qaDecision === "Pending"
  );

  const priorityClass = {
    High: "bg-red-50 text-red-700 border-red-200",
    Normal: "bg-slate-100 text-slate-700 border-slate-200",
    Low: "bg-blue-50 text-blue-700 border-blue-200",
  };

  return (
    <div>
      <PageHeader
        title="QA Review Queue"
        description={`Assigned to ${reviewer?.name} · ${queue.length} sessions pending review`}
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Assigned queue</p>
            <p className="text-2xl font-bold">{queue.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Sessions reviewed</p>
            <p className="text-2xl font-bold">{reviewer?.sessionsReviewed}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Your acceptance rate</p>
            <p className="text-2xl font-bold">
              {Math.round((reviewer?.acceptanceRate ?? 0) * 100)}%
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Assigned Sessions</CardTitle>
          <CardDescription>
            Review media, complete checklist, annotate, and submit decision
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Session ID</TableHead>
                <TableHead>Project</TableHead>
                <TableHead>Scenario</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Submitted</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {queue.map((session) => (
                <TableRow key={session.id}>
                  <TableCell className="font-mono text-xs">
                    {session.id}
                  </TableCell>
                  <TableCell className="max-w-[160px] truncate">
                    {getProjectById(session.projectId)?.name}
                  </TableCell>
                  <TableCell className="max-w-[160px] truncate">
                    {getScenarioById(session.scenarioId)?.name}
                  </TableCell>
                  <TableCell>
                    {session.durationMinutes
                      ? `${session.durationMinutes} min`
                      : "—"}
                  </TableCell>
                  <TableCell>
                    <StatusBadge
                      label={session.priority}
                      className={priorityClass[session.priority]}
                    />
                  </TableCell>
                  <TableCell>
                    <StatusBadge
                      label={session.status}
                      className={sessionStatusClass(session.status)}
                    />
                  </TableCell>
                  <TableCell className="text-sm">
                    {session.submittedAt
                      ? formatDateTime(session.submittedAt)
                      : "—"}
                  </TableCell>
                  <TableCell className="text-right">
                    <Link href={`/qa/review/${session.id}`}>
                      <Button size="sm">Review Session</Button>
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
