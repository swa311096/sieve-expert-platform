"use client";

import { useState } from "react";
import { MoreHorizontal } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { contributors } from "@/lib/mock-data";
import { contributorStatusClass } from "@/lib/status-utils";

export default function AdminContributorsPage() {
  const [rows, setRows] = useState(contributors);

  const updateStatus = (id: string, status: typeof rows[0]["status"]) => {
    setRows((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status } : c))
    );
  };

  const assignProject = (id: string, projectId: string) => {
    setRows((prev) =>
      prev.map((c) =>
        c.id === id && !c.eligibleProjects.includes(projectId)
          ? { ...c, eligibleProjects: [...c.eligibleProjects, projectId] }
          : c
      )
    );
  };

  return (
    <div>
      <PageHeader
        title="Expert Management"
        description="Verify applicants, manage project access, and monitor expert performance."
      />

      <Card>
        <CardHeader>
          <CardTitle>All Experts ({rows.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Language / Accent</TableHead>
                <TableHead>Eligible Projects</TableHead>
                <TableHead>Reliability</TableHead>
                <TableHead>Sessions</TableHead>
                <TableHead>Acceptance</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((contributor) => (
                <TableRow key={contributor.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{contributor.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {contributor.email}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <StatusBadge
                      label={contributor.status}
                      className={contributorStatusClass(contributor.status)}
                    />
                  </TableCell>
                  <TableCell className="text-sm">
                    {contributor.language}
                    <br />
                    <span className="text-muted-foreground">
                      {contributor.accent}
                    </span>
                  </TableCell>
                  <TableCell className="max-w-[160px]">
                    {contributor.eligibleProjects.length > 0 ? (
                      <span className="text-sm">
                        {contributor.eligibleProjects.length} projects
                      </span>
                    ) : (
                      <span className="text-sm text-muted-foreground">None</span>
                    )}
                  </TableCell>
                  <TableCell>{contributor.reliabilityScore || "—"}</TableCell>
                  <TableCell>{contributor.sessionsCompleted}</TableCell>
                  <TableCell>
                    {contributor.acceptanceRate
                      ? `${Math.round(contributor.acceptanceRate * 100)}%`
                      : "—"}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => updateStatus(contributor.id, "Verified")}
                        >
                          Verify
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => updateStatus(contributor.id, "Paused")}
                        >
                          Pause
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => assignProject(contributor.id, "proj-001")}
                        >
                          Assign Project
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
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
