"use client";

import { useState } from "react";
import { Shuffle } from "lucide-react";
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
  getProjectById,
  recordingBlocks as initialBlocks,
} from "@/lib/mock-data";
import { blockStatusClass, formatDateTime } from "@/lib/status-utils";
import type { RecordingBlock } from "@/lib/types";

export default function AdminBlocksPage() {
  const [blocks, setBlocks] = useState<RecordingBlock[]>(initialBlocks);
  const [matchResult, setMatchResult] = useState<string | null>(null);

  const runMatching = (blockId: string) => {
    setBlocks((prev) =>
      prev.map((block) => {
        if (block.id !== blockId) return block;
        const checkedIn = Math.min(
          block.contributorsSignedUp,
          block.contributorsCheckedIn + 4
        );
        const pairs = Math.floor(checkedIn / 2);
        return {
          ...block,
          contributorsCheckedIn: checkedIn,
          matchedPairs: pairs,
          sessionsCreated: pairs,
          noShows: Math.max(0, block.contributorsSignedUp - checkedIn),
        };
      })
    );
    setMatchResult(
      `Matching complete for block ${blockId}. Checked-in experts paired and sessions created.`
    );
  };

  return (
    <div>
      <PageHeader
        title="Recording Blocks & Matching"
        description="Monitor block fill rates, check-ins, and run expert matching."
        action={
          <Button onClick={() => runMatching("block-001")}>
            <Shuffle className="mr-2 h-4 w-4" />
            Run Matching
          </Button>
        }
      />

      {matchResult && (
        <Alert className="mb-6 border-indigo-200 bg-indigo-50">
          <AlertTitle className="text-indigo-900">Matching executed</AlertTitle>
          <AlertDescription className="text-indigo-800">
            {matchResult}
          </AlertDescription>
        </Alert>
      )}

      <div className="mb-6 grid gap-4 sm:grid-cols-4">
        {[
          {
            label: "Total signed up",
            value: blocks.reduce((s, b) => s + b.contributorsSignedUp, 0),
          },
          {
            label: "Checked in",
            value: blocks.reduce((s, b) => s + b.contributorsCheckedIn, 0),
          },
          {
            label: "Matched pairs",
            value: blocks.reduce((s, b) => s + b.matchedPairs, 0),
          },
          {
            label: "No-shows",
            value: blocks.reduce((s, b) => s + b.noShows, 0),
          },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recording Blocks</CardTitle>
          <CardDescription>
            Pair checked-in experts within the same project block
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Project</TableHead>
                <TableHead>Date / Time</TableHead>
                <TableHead>Signed Up</TableHead>
                <TableHead>Checked In</TableHead>
                <TableHead>Matched Pairs</TableHead>
                <TableHead>No-shows</TableHead>
                <TableHead>Sessions</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {blocks.map((block) => (
                <TableRow key={block.id}>
                  <TableCell className="max-w-[180px] font-medium">
                    {getProjectById(block.projectId)?.name}
                  </TableCell>
                  <TableCell>{formatDateTime(block.dateTime)}</TableCell>
                  <TableCell>{block.contributorsSignedUp}</TableCell>
                  <TableCell>{block.contributorsCheckedIn}</TableCell>
                  <TableCell>{block.matchedPairs}</TableCell>
                  <TableCell>{block.noShows}</TableCell>
                  <TableCell>{block.sessionsCreated}</TableCell>
                  <TableCell>
                    <StatusBadge
                      label={block.status}
                      className={blockStatusClass(block.status)}
                    />
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => runMatching(block.id)}
                    >
                      Match
                    </Button>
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
