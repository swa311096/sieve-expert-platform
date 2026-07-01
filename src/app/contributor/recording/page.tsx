"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Circle,
  Mic,
  MicOff,
  Square,
  Video,
  VideoOff,
} from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  getContributorById,
  getDemoMatchPartnerId,
  getDemoScenario,
  getProjectById,
} from "@/lib/mock-data";
import { usePrototype } from "@/lib/prototype-context";

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}

export default function RecordingRoomPage() {
  const {
    waitingRoom,
    recordingStarted,
    recordingSubmitted,
    startRecording,
    submitSession,
  } = usePrototype();

  const [secondsLeft, setSecondsLeft] = useState(30 * 60);
  const [submittedSessionId, setSubmittedSessionId] = useState<string | null>(
    null
  );

  const scenario = getDemoScenario();
  const project = getProjectById(scenario.projectId);
  const partner = getContributorById(
    waitingRoom.partnerId || getDemoMatchPartnerId()
  );
  const currentUser = getContributorById("contrib-001");

  useEffect(() => {
    if (!recordingStarted || recordingSubmitted) return;

    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [recordingStarted, recordingSubmitted]);

  const handleSubmit = () => {
    const id = submitSession();
    setSubmittedSessionId(id);
  };

  return (
    <div>
      <PageHeader
        title="Mock Recording Room"
        description="Simulated 30-minute duplex session. No real recording occurs in this prototype."
      />

      {recordingSubmitted && (
        <Alert className="mb-6 border-emerald-200 bg-emerald-50">
          <AlertTitle className="text-emerald-900">Session submitted</AlertTitle>
          <AlertDescription className="text-emerald-800">
            Session {submittedSessionId} submitted. QA pending. Payment will be
            approved after QA acceptance.
          </AlertDescription>
        </Alert>
      )}

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <StatusBadge
          label={recordingStarted ? "Recording" : "Ready"}
          className={
            recordingStarted
              ? "bg-red-50 text-red-700 border-red-200"
              : "bg-slate-100 text-slate-700 border-slate-200"
          }
        />
        <StatusBadge
          label={`Session: SES-DEMO-${scenario.id.slice(-3)}`}
          className="bg-indigo-50 text-indigo-700 border-indigo-200 font-mono"
        />
        <StatusBadge
          label={project?.name ?? "Project"}
          className="bg-white text-slate-700 border-slate-200"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { name: currentUser?.name ?? "You", role: "Participant A" },
              { name: partner?.name ?? "Partner", role: "Participant B" },
            ].map((participant) => (
              <div
                key={participant.role}
                className="relative aspect-video overflow-hidden rounded-xl border bg-slate-900"
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-slate-700 text-2xl font-semibold text-white">
                    {participant.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  <p className="text-sm font-medium text-white">
                    {participant.name}
                  </p>
                  <p className="text-xs text-slate-300">{participant.role}</p>
                </div>
                {recordingStarted && (
                  <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-red-600 px-2 py-1 text-xs text-white">
                    <Circle className="h-2 w-2 fill-current" />
                    REC
                  </div>
                )}
              </div>
            ))}
          </div>

          <Card>
            <CardContent className="flex flex-wrap items-center justify-between gap-4 p-4">
              <div>
                <p className="text-sm text-muted-foreground">Time remaining</p>
                <p className="font-mono text-3xl font-bold">
                  {formatTime(secondsLeft)}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  onClick={startRecording}
                  disabled={recordingStarted || recordingSubmitted}
                >
                  <Video className="mr-2 h-4 w-4" />
                  Start Mock Recording
                </Button>
                <Button
                  variant="destructive"
                  disabled={!recordingStarted || recordingSubmitted}
                  onClick={() => setSecondsLeft(0)}
                >
                  <Square className="mr-2 h-4 w-4" />
                  End Recording
                </Button>
                <Button
                  variant="secondary"
                  disabled={!recordingStarted || recordingSubmitted}
                  onClick={handleSubmit}
                >
                  Submit Session
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Session details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div>
                <p className="text-muted-foreground">Scenario</p>
                <p className="font-medium">{scenario.name}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Target duration</p>
                <p className="font-medium">30:00</p>
              </div>
              <div>
                <p className="text-muted-foreground">Outputs</p>
                <p>2 audio · 2 video · metadata · consent</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Controls</CardTitle>
              <CardDescription>Mock AV controls</CardDescription>
            </CardHeader>
            <CardContent className="flex gap-2">
              <Button variant="outline" size="icon" disabled>
                <Mic className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" disabled>
                <MicOff className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" disabled>
                <Video className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" disabled>
                <VideoOff className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>

          {recordingSubmitted && (
            <Link href="/contributor">
              <Button variant="outline" className="w-full">Back to Dashboard</Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
