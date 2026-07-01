"use client";

import Link from "next/link";
import {
  CheckCircle2,
  Circle,
  Loader2,
  UserPlus,
  Users,
} from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  getBlockById,
  getContributorById,
  getDemoBlock,
  getDemoMatchPartnerId,
  getProjectById,
} from "@/lib/mock-data";
import { usePrototype } from "@/lib/prototype-context";
import { formatDateTime } from "@/lib/status-utils";

function StepItem({
  done,
  label,
  detail,
}: {
  done: boolean;
  label: string;
  detail?: string;
}) {
  return (
    <div className="flex items-start gap-3">
      {done ? (
        <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600" />
      ) : (
        <Circle className="mt-0.5 h-5 w-5 text-muted-foreground" />
      )}
      <div>
        <p className="text-sm font-medium">{label}</p>
        {detail && (
          <p className="text-xs text-muted-foreground">{detail}</p>
        )}
      </div>
    </div>
  );
}

export default function WaitingRoomPage() {
  const {
    joinedBlockId,
    joinedProjectId,
    waitingRoom,
    runDeviceCheck,
    confirmConsent,
    checkIn,
    findMatch,
  } = usePrototype();

  const block = joinedBlockId
    ? getBlockById(joinedBlockId)
    : getDemoBlock();
  const project = getProjectById(
    joinedProjectId || block?.projectId || "proj-001"
  );
  const partner = waitingRoom.partnerId
    ? getContributorById(waitingRoom.partnerId)
    : getContributorById(getDemoMatchPartnerId());

  const canMatch =
    waitingRoom.checkedIn &&
    waitingRoom.deviceCheckPassed &&
    waitingRoom.consentConfirmed;

  return (
    <div>
      <PageHeader
        title="Waiting Room"
        description="Get set up before you're matched with your recording partner."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Get ready to record</CardTitle>
            <CardDescription>
              {project?.name} · {block && formatDateTime(block.dateTime)}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <StepItem
                done={waitingRoom.checkedIn}
                label="Checked in"
                detail={
                  waitingRoom.checkedIn ? "You're checked in" : "Tap Check In when you arrive"
                }
              />
              <StepItem
                done={waitingRoom.deviceCheckPassed}
                label="Camera & mic"
                detail={
                  waitingRoom.deviceCheckPassed
                    ? "Camera, mic, and internet look good"
                    : "Run a quick device check"
                }
              />
              <StepItem
                done={waitingRoom.consentConfirmed}
                label="Recording consent"
                detail={
                  waitingRoom.consentConfirmed
                    ? "You agreed to be recorded"
                    : "Confirm before matching"
                }
              />
              <StepItem
                done={waitingRoom.matched}
                label="Partner"
                detail={
                  waitingRoom.matched
                    ? `Matched with ${partner?.name}`
                    : "We'll match you once you're ready"
                }
              />
            </div>

            <Separator />

            <div className="flex flex-wrap gap-3">
              <Button
                variant="outline"
                onClick={runDeviceCheck}
                disabled={waitingRoom.deviceCheckPassed}
              >
                Run Device Check
              </Button>
              <Button
                variant="outline"
                onClick={confirmConsent}
                disabled={waitingRoom.consentConfirmed}
              >
                Confirm Consent
              </Button>
              <Button
                variant="outline"
                onClick={checkIn}
                disabled={waitingRoom.checkedIn}
              >
                Check In
              </Button>
              <Button
                onClick={() => findMatch(getDemoMatchPartnerId())}
                disabled={!canMatch || waitingRoom.matched}
              >
                {waitingRoom.matched ? (
                  <>
                    <CheckCircle2 className="mr-2 h-4 w-4" />
                    Matched
                  </>
                ) : (
                  <>
                    <UserPlus className="mr-2 h-4 w-4" />
                    Find Match
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Current block</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div>
                <p className="text-muted-foreground">Project</p>
                <p className="font-medium">{project?.name}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Block time</p>
                <p className="font-medium">
                  {block ? formatDateTime(block.dateTime) : "—"}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">Experts signed up</p>
                <p className="font-medium">{block?.contributorsSignedUp ?? 0}</p>
              </div>
            </CardContent>
          </Card>

          {waitingRoom.matched && partner && (
            <Card className="border-indigo-200 bg-indigo-50/40">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Users className="h-4 w-4" />
                  Matched partner
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-semibold">{partner.name}</p>
                <p className="text-sm text-muted-foreground">
                  {partner.language} · {partner.accent}
                </p>
                <StatusBadge
                  label={`Reliability ${partner.reliabilityScore}%`}
                  className="mt-3 bg-white text-indigo-700 border-indigo-200"
                />
                <Link href="/contributor/scenario">
                  <Button className="mt-4 w-full">Read instructions</Button>
                </Link>
              </CardContent>
            </Card>
          )}

          {!waitingRoom.matched && canMatch && (
            <Card>
              <CardContent className="flex items-center gap-3 p-4">
                <Loader2 className="h-5 w-5 animate-spin text-indigo-600" />
                <p className="text-sm text-muted-foreground">
                  Ready to match. Click Find Match when both participants are
                  checked in.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
