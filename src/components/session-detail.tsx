"use client";

import Link from "next/link";
import { FileAudio, FileVideo } from "lucide-react";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  getContributorById,
  getProjectById,
  getScenarioById,
} from "@/lib/mock-data";
import { usePrototype } from "@/lib/prototype-context";
import {
  formatCurrency,
  formatDateTime,
  paymentStatusClass,
  qaDecisionClass,
  sessionStatusClass,
} from "@/lib/status-utils";
import type { Session } from "@/lib/types";

type SessionDetailRole = "expert" | "admin" | "qa";

interface SessionDetailProps {
  session: Session;
  role: SessionDetailRole;
  backHref: string;
  backLabel: string;
  action?: React.ReactNode;
}

export function SessionDetail({
  session,
  role,
  backHref,
  backLabel,
  action,
}: SessionDetailProps) {
  const { getSessionReview } = usePrototype();
  const review = getSessionReview(session.id);
  const project = getProjectById(session.projectId);
  const scenario = getScenarioById(session.scenarioId);
  const participantA = getContributorById(session.participantAId);
  const participantB = getContributorById(session.participantBId);
  const payAmount = project?.payRate ?? 0;

  const showInternalNotes = role === "admin" || role === "qa";

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="font-mono text-sm text-muted-foreground">{session.id}</p>
          <h1 className="mt-1 text-2xl font-semibold">Session package</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {project?.name} · {scenario?.name}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href={backHref}>
            <Button variant="outline">{backLabel}</Button>
          </Link>
          {action}
        </div>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        <StatusBadge
          label={session.status}
          className={sessionStatusClass(session.status)}
        />
        <StatusBadge
          label={`QA: ${session.qaDecision}`}
          className={qaDecisionClass(session.qaDecision)}
        />
        <StatusBadge
          label={`Pay: ${session.paymentStatus}`}
          className={paymentStatusClass(session.paymentStatus)}
        />
      </div>

      {role === "expert" && review?.rejectionReason && (
        <Card className="mb-6 border-red-200 bg-red-50">
          <CardContent className="p-4 text-sm">
            <p className="font-medium text-red-900">Session not approved</p>
            <p className="mt-1 text-red-800">
              Reason: {review.rejectionReason}
            </p>
            {review.annotations?.reviewerNotes && (
              <p className="mt-2 text-red-700">{review.annotations.reviewerNotes}</p>
            )}
          </CardContent>
        </Card>
      )}

      {role === "expert" && session.paymentStatus === "Approved" && (
        <Card className="mb-6 border-emerald-200 bg-emerald-50">
          <CardContent className="p-4 text-sm">
            <p className="font-medium text-emerald-900">Payment approved</p>
            <p className="mt-1 text-emerald-800">
              {formatCurrency(payAmount)} for this 30-minute session
            </p>
          </CardContent>
        </Card>
      )}

      {session.status === "Escalated" && role === "admin" && (
        <Card className="mb-6 border-orange-200 bg-orange-50">
          <CardContent className="p-4 text-sm">
            <p className="font-medium text-orange-900">Escalated for review</p>
            <p className="mt-1 text-orange-800">
              Reason: {review?.escalationReason ?? "Not specified"}
            </p>
            {review?.resolvedDecision && (
              <p className="mt-2 font-medium text-orange-900">
                Resolved as {review.resolvedDecision}
                {review.resolvedNote ? ` — ${review.resolvedNote}` : ""}
              </p>
            )}
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Media files</CardTitle>
              <CardDescription>2 video + 2 audio per session</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[participantA, participantB].map((participant, i) => (
                <div key={participant?.id ?? i} className="rounded-lg border p-3">
                  <p className="mb-2 text-sm font-medium">
                    Participant {i === 0 ? "A" : "B"}: {participant?.name}
                  </p>
                  <div className="mb-2 flex aspect-video items-center justify-center rounded-md bg-slate-900 text-slate-400">
                    <FileVideo className="mr-2 h-4 w-4" />
                    Video placeholder
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <FileAudio className="h-4 w-4" />
                    <span className="font-mono">
                      {session.id}_P{i + 1}_audio.wav
                    </span>
                  </div>
                </div>
              ))}
              <p className="text-xs text-muted-foreground">
                Media status: {session.mediaStatus}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Metadata</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Duration</span>
                <span>{session.durationMinutes || 30} min</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Submitted</span>
                <span>
                  {session.submittedAt
                    ? formatDateTime(session.submittedAt)
                    : "—"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Environment</span>
                <span>{session.recordingEnvironment ?? "—"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Consent</span>
                <span>{session.consentStatus}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Participants</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div>
                <p className="text-muted-foreground">Participant A</p>
                <p className="font-medium">{participantA?.name}</p>
                <p className="text-xs text-muted-foreground">
                  {scenario?.participantARole.slice(0, 80)}…
                </p>
              </div>
              <Separator />
              <div>
                <p className="text-muted-foreground">Participant B</p>
                <p className="font-medium">{participantB?.name}</p>
                <p className="text-xs text-muted-foreground">
                  {scenario?.participantBRole.slice(0, 80)}…
                </p>
              </div>
            </CardContent>
          </Card>

          {review?.annotations && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">QA annotations</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Conversation type</span>
                  <span>{review.annotations.conversationType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tone</span>
                  <span>{review.annotations.emotionalTone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Scenario adherence</span>
                  <span>{review.annotations.scenarioAdherenceScore}/5</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Turn-taking</span>
                  <span>{review.annotations.turnTakingQualityScore}/5</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Audio quality</span>
                  <span>{review.annotations.audioQualityScore}/5</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Video quality</span>
                  <span>{review.annotations.videoQualityScore}/5</span>
                </div>
                {review.annotations.notableEvents && (
                  <div className="pt-2">
                    <p className="text-muted-foreground">Notable events</p>
                    <p className="mt-1">{review.annotations.notableEvents}</p>
                  </div>
                )}
                {showInternalNotes && review.annotations.reviewerNotes && (
                  <div className="pt-2">
                    <p className="text-muted-foreground">Reviewer notes</p>
                    <p className="mt-1">{review.annotations.reviewerNotes}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle className="text-base">QA & payment</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">QA decision</span>
                <span>{session.qaDecision}</span>
              </div>
              {review?.rejectionReason && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Rejection reason</span>
                  <span>{review.rejectionReason}</span>
                </div>
              )}
              {review?.escalationReason && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Escalation reason</span>
                  <span>{review.escalationReason}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-muted-foreground">Payment status</span>
                <span>{session.paymentStatus}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Pay amount</span>
                <span>{formatCurrency(payAmount)}</span>
              </div>
              {review?.decidedAt && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Reviewed</span>
                  <span>{formatDateTime(review.decidedAt)}</span>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
