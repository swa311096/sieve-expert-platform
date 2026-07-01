"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  getBlockById,
  getProjectById,
  getScenarioById,
  recordingBlocks,
} from "@/lib/mock-data";
import { usePrototype } from "@/lib/prototype-context";
import { blockStatusClass, formatDateTime } from "@/lib/status-utils";

export default function SchedulePageContent() {
  const searchParams = useSearchParams();
  const filterProjectId = searchParams.get("project");
  const filterScenarioId = searchParams.get("scenario");

  const { joinedBlockId, joinBlock, selectScenario, acceptedProjectIds } =
    usePrototype();
  const [confirmedBlockId, setConfirmedBlockId] = useState<string | null>(
    joinedBlockId
  );

  const filteredBlocks = recordingBlocks.filter((block) => {
    const inAcceptedProject = acceptedProjectIds.includes(block.projectId);
    const matchesProjectFilter =
      !filterProjectId || block.projectId === filterProjectId;
    return inAcceptedProject && matchesProjectFilter;
  });

  const filterProject = filterProjectId
    ? getProjectById(filterProjectId)
    : null;
  const filterScenario = filterScenarioId
    ? getScenarioById(filterScenarioId)
    : null;

  const handleJoinBlock = (blockId: string, projectId: string) => {
    if (filterScenarioId) {
      selectScenario(projectId, filterScenarioId);
    }
    joinBlock(blockId, projectId);
    setConfirmedBlockId(blockId);
  };

  const confirmedBlock = confirmedBlockId
    ? getBlockById(confirmedBlockId)
    : null;

  return (
    <div>
      <PageHeader
        title="Schedule"
        description="Pick when you want to record. Show up 5 minutes early to get set up."
      />

      {filterProject && filterScenario && (
        <Alert className="mb-6">
          <AlertTitle>Recording setup</AlertTitle>
          <AlertDescription>
            Project: <strong>{filterProject.name}</strong> · Topic:{" "}
            <strong>{filterScenario.name}</strong>
          </AlertDescription>
        </Alert>
      )}

      {confirmedBlock && (
        <Alert className="mb-6 border-emerald-200 bg-emerald-50">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          <AlertTitle className="text-emerald-900">You&apos;re scheduled</AlertTitle>
          <AlertDescription className="text-emerald-800">
            <strong>{getProjectById(confirmedBlock.projectId)?.name}</strong> on{" "}
            <strong>{formatDateTime(confirmedBlock.dateTime)}</strong>. Check in
            5 minutes before your start time.
          </AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Available times</CardTitle>
          <CardDescription>
            {filterProject
              ? `Open slots for ${filterProject.name}`
              : "Recording times for projects you're accepted into"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Project</TableHead>
                <TableHead>Date & time</TableHead>
                <TableHead>People signed up</TableHead>
                <TableHead>Spots left</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredBlocks.map((block) => {
                const project = getProjectById(block.projectId);
                const isJoined = confirmedBlockId === block.id;
                const isFull = block.status === "Full";
                const spotsLeft = Math.max(
                  0,
                  block.targetSessions * 2 - block.contributorsSignedUp
                );

                return (
                  <TableRow key={block.id}>
                    <TableCell className="max-w-[200px] font-medium">
                      {project?.name}
                    </TableCell>
                    <TableCell>{formatDateTime(block.dateTime)}</TableCell>
                    <TableCell>{block.contributorsSignedUp}</TableCell>
                    <TableCell>{isFull ? "Full" : spotsLeft}</TableCell>
                    <TableCell>
                      <StatusBadge
                        label={block.status === "Full" ? "Full" : "Open"}
                        className={blockStatusClass(block.status)}
                      />
                    </TableCell>
                    <TableCell className="text-right">
                      {isJoined ? (
                        <Link href="/contributor/waiting-room">
                          <Button size="sm">Go to waiting room</Button>
                        </Link>
                      ) : (
                        <Button
                          size="sm"
                          variant={isFull ? "secondary" : "default"}
                          disabled={isFull}
                          onClick={() =>
                            handleJoinBlock(block.id, block.projectId)
                          }
                        >
                          {isFull ? "Full" : "Reserve this time"}
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
