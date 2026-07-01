"use client";

import Link from "next/link";
import { AlertTriangle, CheckCircle2, XCircle } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  getDemoScenario,
  getProjectById,
  getScenarioById,
} from "@/lib/mock-data";
import { usePrototype } from "@/lib/prototype-context";

export default function ScenarioPage() {
  const { selectedScenarioId } = usePrototype();
  const scenario =
    (selectedScenarioId && getScenarioById(selectedScenarioId)) ||
    getDemoScenario();
  const project = getProjectById(scenario.projectId);

  return (
    <div>
      <PageHeader
        title="Instructions"
        description="Read this before you record. It tells you what to talk about and how to play your role."
      />

      <div className="mx-auto max-w-3xl space-y-6">
        <Card>
          <CardHeader>
            <CardDescription>{project?.name}</CardDescription>
            <CardTitle className="text-2xl">{scenario.name}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                What this conversation is about
              </p>
              <p className="mt-1">{scenario.conversationGoal}</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border bg-indigo-50/50 p-4">
                <p className="text-xs font-semibold uppercase text-indigo-600">
                  Your role (Participant A)
                </p>
                <p className="mt-2 text-sm">{scenario.participantARole}</p>
              </div>
              <div className="rounded-lg border bg-violet-50/50 p-4">
                <p className="text-xs font-semibold uppercase text-violet-600">
                  Partner&apos;s role (Participant B)
                </p>
                <p className="mt-2 text-sm">{scenario.participantBRole}</p>
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Tone to aim for
              </p>
              <p className="mt-1 capitalize">{scenario.emotionalTone}</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="mb-2 flex items-center gap-2 text-sm font-medium">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Do
                </p>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  {scenario.doInstructions.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="mb-2 flex items-center gap-2 text-sm font-medium">
                  <XCircle className="h-4 w-4 text-red-600" />
                  Don&apos;t
                </p>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  {scenario.dontInstructions.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
              <p className="mb-2 flex items-center gap-2 text-sm font-medium text-amber-900">
                <AlertTriangle className="h-4 w-4" />
                Your session may be rejected if…
              </p>
              <ul className="space-y-1 text-sm text-amber-800">
                {scenario.rejectionCriteria.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/contributor/blocks" className="flex-1">
                <Button variant="outline" className="w-full">
                  Pick a recording time
                </Button>
              </Link>
              <Link href="/contributor/waiting-room" className="flex-1">
                <Button className="w-full">Continue to waiting room</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
