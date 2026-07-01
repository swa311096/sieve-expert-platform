"use client";

import Link from "next/link";
import { useState } from "react";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Card,
  CardContent,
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
  getContributorById,
  getProjectById,
} from "@/lib/mock-data";
import { usePrototype } from "@/lib/prototype-context";
import {
  applicationStatusClass,
  formatDateTime,
} from "@/lib/status-utils";
import type { ProjectApplication } from "@/lib/types";

export default function AdminApplicationsPage() {
  const {
    projectApplications,
    approveApplication,
    rejectApplication,
    sessions,
  } = usePrototype();
  const [viewAssessment, setViewAssessment] =
    useState<ProjectApplication | null>(null);

  const pendingApps = projectApplications.filter((a) => a.status === "Pending");
  const escalatedSessions = sessions.filter((s) => s.status === "Escalated");

  return (
    <div>
      <PageHeader
        title="Applications & Escalations"
        description="Review expert applications, assessment answers, and escalated sessions."
      />

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>
            Pending applications ({pendingApps.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {pendingApps.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No pending applications.
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Expert</TableHead>
                  <TableHead>Project</TableHead>
                  <TableHead>Submitted</TableHead>
                  <TableHead>Assessment</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pendingApps.map((app) => {
                  const expert = getContributorById(app.expertId);
                  const project = getProjectById(app.projectId);
                  return (
                    <TableRow key={app.id}>
                      <TableCell>
                        <p className="font-medium">{expert?.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {expert?.email}
                        </p>
                      </TableCell>
                      <TableCell>{project?.name}</TableCell>
                      <TableCell className="text-sm">
                        {formatDateTime(app.submittedAt)}
                      </TableCell>
                      <TableCell>
                        {app.assessmentAnswers ? (
                          <Button
                            size="sm"
                            variant="link"
                            className="h-auto p-0"
                            onClick={() => setViewAssessment(app)}
                          >
                            View answers
                          </Button>
                        ) : (
                          <span className="text-xs text-muted-foreground">
                            Not submitted
                          </span>
                        )}
                      </TableCell>
                      <TableCell>
                        <StatusBadge
                          label={app.status}
                          className={applicationStatusClass(app.status)}
                        />
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => rejectApplication(app.id)}
                          >
                            Reject
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => approveApplication(app.id)}
                          >
                            Approve
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            Escalated sessions ({escalatedSessions.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {escalatedSessions.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No escalated sessions.
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Session</TableHead>
                  <TableHead>Project</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {escalatedSessions.map((session) => (
                  <TableRow key={session.id}>
                    <TableCell className="font-mono text-xs">
                      {session.id}
                    </TableCell>
                    <TableCell>
                      {getProjectById(session.projectId)?.name}
                    </TableCell>
                    <TableCell>
                      <StatusBadge
                        label={session.status}
                        className="bg-orange-50 text-orange-700 border-orange-200"
                      />
                    </TableCell>
                    <TableCell className="text-right">
                      <Link href={`/admin/sessions/${session.id}`}>
                        <Button size="sm">Review & resolve</Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Dialog
        open={!!viewAssessment}
        onOpenChange={(open) => !open && setViewAssessment(null)}
      >
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Assessment answers</DialogTitle>
          </DialogHeader>
          {viewAssessment?.assessmentAnswers && (
            <div className="space-y-4 text-sm">
              {Object.entries(viewAssessment.assessmentAnswers).map(
                ([key, value]) => (
                  <div key={key}>
                    <p className="font-medium capitalize text-muted-foreground">
                      {key.replace(/_/g, " ")}
                    </p>
                    <p className="mt-1">{value}</p>
                  </div>
                )
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
