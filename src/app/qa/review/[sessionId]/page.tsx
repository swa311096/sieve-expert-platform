"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { use, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  FileAudio,
  FileVideo,
} from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  getContributorById,
  getProjectById,
  getScenarioById,
} from "@/lib/mock-data";
import { usePrototype } from "@/lib/prototype-context";
import type { EscalationReason, RejectionReason } from "@/lib/types";

const QA_CHECKLIST = [
  "2 audio files present",
  "2 video files present",
  "Audio usable",
  "Video usable",
  "Streams synchronized",
  "Both participants visible",
  "Consent complete",
  "Metadata complete",
  "Scenario followed",
  "Natural conversation",
  "Speaker balance",
  "No unsafe content",
];

const REJECTION_REASONS: RejectionReason[] = [
  "Missing audio",
  "Missing video",
  "Poor audio quality",
  "Poor video quality",
  "Sync issue",
  "Missing consent",
  "Missing metadata",
  "Scenario noncompliance",
  "Unnatural conversation",
  "Unsafe content",
  "Too short",
  "Duplicate",
  "Other",
];

const ESCALATION_REASONS: EscalationReason[] = [
  "Consent concern",
  "Safety concern",
  "Ambiguous quality decision",
  "Technical issue",
  "Reviewer unsure",
];

export default function QAReviewPage({
  params,
}: {
  params: Promise<{ sessionId: string }>;
}) {
  const { sessionId } = use(params);
  const router = useRouter();
  const { sessions, submitQADecision } = usePrototype();

  const session = sessions.find((s) => s.id === sessionId);
  const project = session ? getProjectById(session.projectId) : null;
  const scenario = session ? getScenarioById(session.scenarioId) : null;
  const participantA = session
    ? getContributorById(session.participantAId)
    : null;
  const participantB = session
    ? getContributorById(session.participantBId)
    : null;

  const [checklist, setChecklist] = useState<Record<string, boolean>>({});
  const [decision, setDecision] = useState<
    "Accepted" | "Rejected" | "Escalated" | ""
  >("");
  const [rejectionReason, setRejectionReason] = useState<RejectionReason | "">(
    ""
  );
  const [escalationReason, setEscalationReason] = useState<
    EscalationReason | ""
  >("");
  const [submitted, setSubmitted] = useState(false);
  const [annotations, setAnnotations] = useState({
    conversationType: "Emotional support",
    emotionalTone: "Empathetic, calm",
    scenarioAdherenceScore: 4,
    turnTakingQualityScore: 4,
    audioQualityScore: 4,
    videoQualityScore: 4,
    notableEvents: "",
    reviewerNotes: "",
  });

  if (!session) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Session not found.</p>
        <Link href="/qa">
          <Button className="mt-4">Back to queue</Button>
        </Link>
      </div>
    );
  }

  const toggleChecklist = (item: string) => {
    setChecklist((prev) => ({ ...prev, [item]: !prev[item] }));
  };

  const canSubmit =
    decision === "Accepted" ||
    (decision === "Rejected" && rejectionReason) ||
    (decision === "Escalated" && escalationReason);

  const handleSubmit = () => {
    if (!canSubmit || !decision) return;
    submitQADecision(sessionId, decision, {
      annotations,
      rejectionReason: rejectionReason || undefined,
      escalationReason: escalationReason || undefined,
    });
    setSubmitted(true);
    setTimeout(() => router.push("/qa"), 2000);
  };

  return (
    <div>
      <PageHeader
        title={`Review Session ${session.id}`}
        description={`${project?.name} · ${scenario?.name}`}
        action={
          <div className="flex gap-2">
            <Link href="/qa">
              <Button variant="outline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Queue
              </Button>
            </Link>
            <Link href={`/admin/sessions/${session.id}`}>
              <Button variant="outline" size="sm">
                View session package
              </Button>
            </Link>
          </div>
        }
      />

      {submitted && (
        <Alert className="mb-6 border-emerald-200 bg-emerald-50">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          <AlertTitle className="text-emerald-900">Decision submitted</AlertTitle>
          <AlertDescription className="text-emerald-800">
            Session status updated to {decision}. Returning to reviewer queue…
          </AlertDescription>
        </Alert>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Media review
          </h2>
          {[participantA, participantB].map((participant, i) => (
            <Card key={participant?.id ?? i}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">
                  Participant {i === 0 ? "A" : "B"}: {participant?.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex aspect-video items-center justify-center rounded-lg bg-slate-900 text-slate-400">
                  <FileVideo className="mr-2 h-5 w-5" />
                  Video placeholder
                </div>
                <div className="flex items-center gap-2 rounded-md border p-3 text-sm">
                  <FileAudio className="h-4 w-4 text-muted-foreground" />
                  <span className="font-mono text-xs">
                    {session.id}_P{i + 1}_audio.wav
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Transcript placeholder</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border bg-slate-50 p-4 text-sm text-muted-foreground">
                <p>
                  <strong>A:</strong> Honestly today was just… a lot. Work piled
                  up and I felt like I couldn&apos;t catch a breath.
                </p>
                <p className="mt-2">
                  <strong>B:</strong> That sounds really overwhelming. What part
                  of the day hit you the hardest?
                </p>
                <p className="mt-2">
                  <strong>A:</strong> Probably the meeting where everything got
                  pushed onto my plate last minute…
                </p>
                <p className="mt-4 text-xs italic">
                  Full transcript available in production system
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Tabs defaultValue="info" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="info">Session Info</TabsTrigger>
              <TabsTrigger value="checklist">QA Checklist</TabsTrigger>
              <TabsTrigger value="annotations">Annotations</TabsTrigger>
              <TabsTrigger value="decision">Decision</TabsTrigger>
            </TabsList>

            <TabsContent value="info" className="mt-4">
              <Card>
                <CardContent className="grid gap-4 p-6 text-sm">
                  {[
                    ["Session ID", session.id],
                    ["Project", project?.name],
                    ["Scenario", scenario?.name],
                    [
                      "Participant roles",
                      `A: ${scenario?.participantARole.slice(0, 50)}…`,
                    ],
                    ["Duration", `${session.durationMinutes || 30} minutes`],
                    ["Consent status", session.consentStatus],
                    ["Metadata status", session.mediaStatus === "Complete" ? "Complete" : "Incomplete"],
                    [
                      "Recording environment",
                      session.recordingEnvironment ?? "Not recorded",
                    ],
                  ].map(([label, value]) => (
                    <div key={label as string}>
                      <p className="text-muted-foreground">{label}</p>
                      <p className="font-medium">{value}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="checklist" className="mt-4">
              <Card>
                <CardContent className="space-y-3 p-6">
                  {QA_CHECKLIST.map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <Checkbox
                        id={item}
                        checked={checklist[item] ?? false}
                        onCheckedChange={() => toggleChecklist(item)}
                      />
                      <Label htmlFor={item} className="text-sm font-normal">
                        {item}
                      </Label>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="annotations" className="mt-4">
              <Card>
                <CardContent className="space-y-4 p-6">
                  <div className="grid gap-2">
                    <Label>Conversation type</Label>
                    <Input
                      value={annotations.conversationType}
                      onChange={(e) =>
                        setAnnotations((a) => ({
                          ...a,
                          conversationType: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label>Emotional tone</Label>
                    <Input
                      value={annotations.emotionalTone}
                      onChange={(e) =>
                        setAnnotations((a) => ({
                          ...a,
                          emotionalTone: e.target.value,
                        }))
                      }
                    />
                  </div>
                  {(
                    [
                      ["scenarioAdherenceScore", "Scenario adherence (1-5)"],
                      ["turnTakingQualityScore", "Turn-taking quality (1-5)"],
                      ["audioQualityScore", "Audio quality (1-5)"],
                      ["videoQualityScore", "Video quality (1-5)"],
                    ] as const
                  ).map(([key, label]) => (
                    <div key={key} className="grid gap-2">
                      <Label>{label}</Label>
                      <Input
                        type="number"
                        min={1}
                        max={5}
                        value={annotations[key]}
                        onChange={(e) =>
                          setAnnotations((a) => ({
                            ...a,
                            [key]: Number(e.target.value),
                          }))
                        }
                      />
                    </div>
                  ))}
                  <div className="grid gap-2">
                    <Label>Notable events</Label>
                    <Textarea
                      value={annotations.notableEvents}
                      onChange={(e) =>
                        setAnnotations((a) => ({
                          ...a,
                          notableEvents: e.target.value,
                        }))
                      }
                      placeholder="Any notable moments during the session"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label>Reviewer notes</Label>
                    <Textarea
                      value={annotations.reviewerNotes}
                      onChange={(e) =>
                        setAnnotations((a) => ({
                          ...a,
                          reviewerNotes: e.target.value,
                        }))
                      }
                      placeholder="Internal QA notes"
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="decision" className="mt-4">
              <Card>
                <CardContent className="space-y-4 p-6">
                  <div className="grid grid-cols-3 gap-2">
                    {(["Accepted", "Rejected", "Escalated"] as const).map(
                      (opt) => (
                        <Button
                          key={opt}
                          variant={decision === opt ? "default" : "outline"}
                          onClick={() => {
                            setDecision(opt);
                            setRejectionReason("");
                            setEscalationReason("");
                          }}
                        >
                          {opt}
                        </Button>
                      )
                    )}
                  </div>

                  {decision === "Rejected" && (
                    <div className="grid gap-2">
                      <Label>Rejection reason (required)</Label>
                      <Select
                        value={rejectionReason}
                        onValueChange={(v) =>
                          setRejectionReason(v as RejectionReason)
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select reason" />
                        </SelectTrigger>
                        <SelectContent>
                          {REJECTION_REASONS.map((reason) => (
                            <SelectItem key={reason} value={reason}>
                              {reason}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  {decision === "Escalated" && (
                    <div className="grid gap-2">
                      <Label>Escalation reason (required)</Label>
                      <Select
                        value={escalationReason}
                        onValueChange={(v) =>
                          setEscalationReason(v as EscalationReason)
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select reason" />
                        </SelectTrigger>
                        <SelectContent>
                          {ESCALATION_REASONS.map((reason) => (
                            <SelectItem key={reason} value={reason}>
                              {reason}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  <Button
                    className="w-full"
                    disabled={!canSubmit || submitted}
                    onClick={handleSubmit}
                  >
                    Submit Decision
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
