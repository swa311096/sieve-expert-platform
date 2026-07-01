"use client";

import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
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
  getScenarioById,
} from "@/lib/mock-data";
import { usePrototype } from "@/lib/prototype-context";
import {
  paymentStatusClass,
  qaDecisionClass,
  sessionStatusClass,
} from "@/lib/status-utils";

export default function AdminSessionsPage() {
  const { sessions } = usePrototype();

  return (
    <div>
      <PageHeader
        title="Sessions"
        description="End-to-end session traceability from scheduling through QA and payment."
      />

      <Card>
        <CardHeader>
          <CardTitle>All Sessions ({sessions.length})</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Session ID</TableHead>
                <TableHead>Project</TableHead>
                <TableHead>Scenario</TableHead>
                <TableHead>Participant A</TableHead>
                <TableHead>Participant B</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Consent</TableHead>
                <TableHead>Media</TableHead>
                <TableHead>QA</TableHead>
                <TableHead>Payment</TableHead>
                <TableHead className="text-right">Details</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sessions.map((session) => (
                <TableRow key={session.id}>
                  <TableCell className="font-mono text-xs whitespace-nowrap">
                    <Link
                      href={`/admin/sessions/${session.id}`}
                      className="text-indigo-600 hover:underline"
                    >
                      {session.id}
                    </Link>
                  </TableCell>
                  <TableCell className="max-w-[140px] truncate text-sm">
                    {getProjectById(session.projectId)?.name}
                  </TableCell>
                  <TableCell className="max-w-[140px] truncate text-sm">
                    {getScenarioById(session.scenarioId)?.name}
                  </TableCell>
                  <TableCell className="text-sm">
                    {getContributorById(session.participantAId)?.name}
                  </TableCell>
                  <TableCell className="text-sm">
                    {getContributorById(session.participantBId)?.name}
                  </TableCell>
                  <TableCell>
                    <StatusBadge
                      label={session.status}
                      className={sessionStatusClass(session.status)}
                    />
                  </TableCell>
                  <TableCell className="text-sm">{session.consentStatus}</TableCell>
                  <TableCell className="text-sm">{session.mediaStatus}</TableCell>
                  <TableCell>
                    <StatusBadge
                      label={session.qaDecision}
                      className={qaDecisionClass(session.qaDecision)}
                    />
                  </TableCell>
                  <TableCell>
                    <StatusBadge
                      label={session.paymentStatus}
                      className={paymentStatusClass(session.paymentStatus)}
                    />
                  </TableCell>
                  <TableCell className="text-right">
                    <Link href={`/admin/sessions/${session.id}`}>
                      <Button size="sm" variant="outline">
                        View
                      </Button>
                    </Link>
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
