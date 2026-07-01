"use client";

import { use, useState } from "react";
import Link from "next/link";
import { SessionDetail } from "@/components/session-detail";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { usePrototype } from "@/lib/prototype-context";

export default function AdminSessionPage({
  params,
}: {
  params: Promise<{ sessionId: string }>;
}) {
  const { sessionId } = use(params);
  const { sessions, resolveEscalation } = usePrototype();
  const session = sessions.find((s) => s.id === sessionId);
  const [resolveOpen, setResolveOpen] = useState(false);
  const [resolveNote, setResolveNote] = useState("");

  if (!session) {
    return (
      <div className="py-12 text-center">
        <p className="text-muted-foreground">Session not found.</p>
        <Link href="/admin/sessions">
          <Button className="mt-4">Back to Sessions</Button>
        </Link>
      </div>
    );
  }

  const handleResolve = (decision: "Accepted" | "Rejected") => {
    resolveEscalation(sessionId, decision, resolveNote || undefined);
    setResolveOpen(false);
    setResolveNote("");
  };

  return (
    <>
      <SessionDetail
        session={session}
        role="admin"
        backHref="/admin/sessions"
        backLabel="Back to Sessions"
        action={
          <div className="flex gap-2">
            {session.status === "Escalated" && (
              <Button onClick={() => setResolveOpen(true)}>
                Resolve escalation
              </Button>
            )}
            {(session.status === "Submitted" || session.status === "In QA") && (
              <Link href={`/qa/review/${session.id}`}>
                <Button variant="secondary">Open QA review</Button>
              </Link>
            )}
          </div>
        }
      />

      <Dialog open={resolveOpen} onOpenChange={setResolveOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Resolve escalation</DialogTitle>
          </DialogHeader>
          <Textarea
            placeholder="Optional note for the resolution"
            value={resolveNote}
            onChange={(e) => setResolveNote(e.target.value)}
          />
          <DialogFooter className="gap-2 sm:gap-2">
            <Button variant="outline" onClick={() => handleResolve("Rejected")}>
              Reject session
            </Button>
            <Button onClick={() => handleResolve("Accepted")}>
              Accept session
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
