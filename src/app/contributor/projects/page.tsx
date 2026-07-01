"use client";

import Link from "next/link";
import { ArrowRight, FolderOpen } from "lucide-react";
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
  getProjectById,
  getScenariosByProjectId,
} from "@/lib/mock-data";
import { usePrototype } from "@/lib/prototype-context";
import { formatCurrency } from "@/lib/status-utils";

export default function MyProjectsPage() {
  const { acceptedProjectIds } = usePrototype();

  const myProjects = acceptedProjectIds
    .map((id) => getProjectById(id))
    .filter(Boolean);

  if (myProjects.length === 0) {
    return (
      <div>
        <PageHeader
          title="My Projects"
          description="Projects you've been accepted into."
        />
        <Card className="max-w-lg">
          <CardContent className="flex flex-col items-center py-12 text-center">
            <FolderOpen className="mb-4 h-12 w-12 text-muted-foreground" />
            <p className="font-medium">You&apos;re not in any projects yet</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Apply to a project first. Once accepted, it will show up here.
            </p>
            <Link href="/contributor/applications" className="mt-6">
              <Button>Browse applications</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="My Projects"
        description="Open a project to pick a conversation topic, then schedule and record."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {myProjects.map((project) => {
          const scenarioCount = getScenariosByProjectId(project!.id).length;

          return (
            <Link key={project!.id} href={`/contributor/projects/${project!.id}`}>
              <Card className="h-full transition-all hover:border-indigo-200 hover:shadow-md">
                <CardHeader>
                  <CardTitle className="text-lg">{project!.name}</CardTitle>
                  <CardDescription>{project!.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      {scenarioCount} conversation topics
                    </span>
                    <span className="font-medium">
                      {formatCurrency(project!.payRate)}/session
                    </span>
                  </div>
                  <span className="mt-4 inline-flex items-center text-sm font-medium text-indigo-600">
                    Open project
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </span>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
