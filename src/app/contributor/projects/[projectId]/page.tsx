"use client";

import Link from "next/link";
import { use, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  getProjectById,
  getScenariosByProjectId,
} from "@/lib/mock-data";
import { usePrototype } from "@/lib/prototype-context";
import type { Scenario } from "@/lib/types";

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = use(params);
  const { acceptedProjectIds, selectScenario } = usePrototype();
  const [selectedScenario, setSelectedScenario] = useState<Scenario | null>(
    null
  );

  const project = getProjectById(projectId);
  const scenarios = getScenariosByProjectId(projectId);
  const isAccepted = acceptedProjectIds.includes(projectId);

  if (!project) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Project not found.</p>
        <Link href="/contributor/projects">
          <Button className="mt-4">Back to My Projects</Button>
        </Link>
      </div>
    );
  }

  if (!isAccepted) {
    return (
      <div>
        <PageHeader title={project.name} />
        <Card className="max-w-lg">
          <CardContent className="py-8 text-center">
            <p className="font-medium">You need to be accepted first</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Apply to this project before you can view conversation topics.
            </p>
            <Link href="/contributor/applications" className="mt-6 inline-block">
              <Button>Go to Applications</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleOpenScenario = (scenario: Scenario) => {
    setSelectedScenario(scenario);
  };

  const handleContinue = () => {
    if (!selectedScenario) return;
    selectScenario(projectId, selectedScenario.id);
    setSelectedScenario(null);
  };

  return (
    <div>
      <PageHeader
        title={project.name}
        description="Pick a conversation topic. You'll review the instructions, choose a time, and record with a partner."
        action={
          <Link href="/contributor/projects">
            <Button variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              My Projects
            </Button>
          </Link>
        }
      />

      <div className="mb-6 rounded-lg border bg-indigo-50/50 p-4 text-sm">
        <p className="font-medium text-indigo-900">What happens next</p>
        <p className="mt-1 text-indigo-800">
          1. Choose a topic below → 2. Read the instructions → 3. Pick a
          recording time → 4. Meet your partner and record
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {scenarios.map((scenario) => (
          <Card
            key={scenario.id}
            className="cursor-pointer transition-all hover:border-indigo-200 hover:shadow-sm"
            onClick={() => handleOpenScenario(scenario)}
          >
            <CardHeader>
              <CardTitle className="text-base">{scenario.name}</CardTitle>
              <CardDescription className="line-clamp-2">
                {scenario.conversationGoal}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">
                Tone: {scenario.emotionalTone}
              </p>
              <span className="mt-3 inline-flex items-center text-sm font-medium text-indigo-600">
                View topic
                <ArrowRight className="ml-1 h-4 w-4" />
              </span>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog
        open={!!selectedScenario}
        onOpenChange={(open) => !open && setSelectedScenario(null)}
      >
        <DialogContent className="max-w-lg">
          {selectedScenario && (
            <>
              <DialogHeader>
                <DialogDescription>{project.name}</DialogDescription>
                <DialogTitle>{selectedScenario.name}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 text-sm">
                <div>
                  <p className="font-medium text-muted-foreground">What you&apos;ll talk about</p>
                  <p className="mt-1">{selectedScenario.conversationGoal}</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg bg-slate-50 p-3">
                    <p className="text-xs font-medium text-indigo-600">You might play</p>
                    <p className="mt-1">{selectedScenario.participantARole}</p>
                  </div>
                  <div className="rounded-lg bg-slate-50 p-3">
                    <p className="text-xs font-medium text-violet-600">Partner might play</p>
                    <p className="mt-1">{selectedScenario.participantBRole}</p>
                  </div>
                </div>
                <p className="text-muted-foreground">
                  Tone: {selectedScenario.emotionalTone}
                </p>
              </div>
              <DialogFooter className="flex-col gap-2 sm:flex-col">
                <Link
                  href="/contributor/scenario"
                  className="w-full"
                  onClick={handleContinue}
                >
                  <Button className="w-full">Read full instructions</Button>
                </Link>
                <Link
                  href={`/contributor/blocks?project=${projectId}&scenario=${selectedScenario.id}`}
                  className="w-full"
                  onClick={handleContinue}
                >
                  <Button variant="outline" className="w-full">
                    Pick a recording time
                  </Button>
                </Link>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
