"use client";

import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { projects } from "@/lib/mock-data";
import { useApplicationStatus, usePrototype } from "@/lib/prototype-context";
import {
  applicationStatusClass,
  formatCurrency,
} from "@/lib/status-utils";

function ApplicationCard({ projectId }: { projectId: string }) {
  const project = projects.find((p) => p.id === projectId)!;
  const status = useApplicationStatus(projectId);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-base leading-snug">{project.name}</CardTitle>
          <StatusBadge
            label={status}
            className={applicationStatusClass(status)}
          />
        </div>
        <CardDescription>{project.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-md bg-slate-50 p-2">
            <p className="text-xs text-muted-foreground">Session length</p>
            <p className="font-medium">30 minutes</p>
          </div>
          <div className="rounded-md bg-slate-50 p-2">
            <p className="text-xs text-muted-foreground">Pay per session</p>
            <p className="font-medium">{formatCurrency(project.payRate)}</p>
          </div>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Language needed</p>
          <p>{project.languageRequirements}</p>
        </div>
      </CardContent>
      <CardFooter>
        {status === "Accepted" ? (
          <Link href={`/contributor/projects/${project.id}`} className="w-full">
            <Button className="w-full" variant="outline">
              Open project
            </Button>
          </Link>
        ) : status === "Pending" ? (
          <Button className="w-full" variant="secondary" disabled>
            Application under review
          </Button>
        ) : status === "Rejected" ? (
          <Button className="w-full" variant="secondary" disabled>
            Not accepted
          </Button>
        ) : (
          <Link
            href={`/contributor/applications/${project.id}`}
            className="w-full"
          >
            <Button className="w-full">Apply & take assessment</Button>
          </Link>
        )}
      </CardFooter>
    </Card>
  );
}

export default function ApplicationsPage() {
  const { acceptedProjectIds, profileCompletion } = usePrototype();
  const profileSectionsDone = Object.values(profileCompletion).filter(Boolean)
    .length;

  return (
    <div>
      <PageHeader
        title="Applications"
        description="Complete your profile, take a project assessment, and apply to join a track."
        action={
          <Link href="/contributor/profile">
            <Button variant="outline">Profile ({profileSectionsDone}/5)</Button>
          </Link>
        }
      />

      {acceptedProjectIds.length > 0 && (
        <Alert className="mb-6 border-emerald-200 bg-emerald-50">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          <AlertTitle className="text-emerald-900">
            You&apos;re in {acceptedProjectIds.length}{" "}
            {acceptedProjectIds.length === 1 ? "project" : "projects"}
          </AlertTitle>
          <AlertDescription className="text-emerald-800">
            Go to{" "}
            <Link href="/contributor/projects" className="font-medium underline">
              My Projects
            </Link>{" "}
            to choose a conversation topic and start recording.
          </AlertDescription>
        </Alert>
      )}

      <div className="mb-6 rounded-lg border bg-white p-4 text-sm text-muted-foreground">
        <p className="font-medium text-foreground">How it works</p>
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          <li>
            Complete your{" "}
            <Link href="/contributor/profile" className="text-indigo-600 underline">
              profile
            </Link>{" "}
            (personal info, devices, languages, resume).
          </li>
          <li>Apply to a project and complete the project assessment.</li>
          <li>Wait for review — usually 1–2 days.</li>
          <li>Once accepted, pick a topic, schedule, and record.</li>
        </ol>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <ApplicationCard key={project.id} projectId={project.id} />
        ))}
      </div>
    </div>
  );
}
