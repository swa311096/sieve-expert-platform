"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { projects as initialProjects } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/status-utils";
import type { Project } from "@/lib/types";

export default function AdminProjectsPage() {
  const [projectList, setProjectList] = useState(initialProjects);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleCreateProject = () => {
    const newProject: Project = {
      id: `proj-${Date.now()}`,
      name: "New Project Track",
      description: "Draft project created in prototype.",
      conversationFamily: "Custom",
      scenarioType: "Open Conversation",
      sessionLengthMinutes: 30,
      payRate: 40,
      languageRequirements: "English",
      targetHours: 1000,
      acceptedHours: 0,
      activeContributors: 0,
      qaAcceptanceRate: 0,
      status: "Draft",
    };
    setProjectList((prev) => [...prev, newProject]);
    setDialogOpen(false);
  };

  return (
    <div>
      <PageHeader
        title="Project Management"
        description="Configure project tracks, pay rates, target hours, and QA performance."
        action={
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Create Project
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create Project</DialogTitle>
                <DialogDescription>
                  Mock project creation for prototype demonstration.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Project name</Label>
                  <Input id="name" placeholder="New conversation track" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="family">Conversation family</Label>
                  <Input id="family" placeholder="e.g. Customer Service" />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleCreateProject}>Create</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        }
      />

      <Card>
        <CardHeader>
          <CardTitle>Projects ({projectList.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Project</TableHead>
                <TableHead>Family</TableHead>
                <TableHead>Target Hrs</TableHead>
                <TableHead>Accepted Hrs</TableHead>
                <TableHead>Pay Rate</TableHead>
                <TableHead>Experts</TableHead>
                <TableHead>QA Rate</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {projectList.map((project) => (
                <TableRow key={project.id}>
                  <TableCell>
                    <p className="font-medium">{project.name}</p>
                    <p className="max-w-[200px] truncate text-xs text-muted-foreground">
                      {project.description}
                    </p>
                  </TableCell>
                  <TableCell className="text-sm">
                    {project.conversationFamily}
                  </TableCell>
                  <TableCell>{project.targetHours.toLocaleString()}</TableCell>
                  <TableCell>{project.acceptedHours.toLocaleString()}</TableCell>
                  <TableCell>{formatCurrency(project.payRate)}</TableCell>
                  <TableCell>{project.activeContributors}</TableCell>
                  <TableCell>
                    {Math.round(project.qaAcceptanceRate * 100)}%
                  </TableCell>
                  <TableCell>
                    <StatusBadge
                      label={project.status}
                      className={
                        project.status === "Active"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : "bg-slate-100 text-slate-600 border-slate-200"
                      }
                    />
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button size="sm" variant="outline">
                        Add Scenario
                      </Button>
                      <Button size="sm" variant="ghost">
                        View
                      </Button>
                    </div>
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
