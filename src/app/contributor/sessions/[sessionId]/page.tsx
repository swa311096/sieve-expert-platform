"use client";

import { use } from "react";
import Link from "next/link";
import { SessionDetail } from "@/components/session-detail";
import { Button } from "@/components/ui/button";
import { usePrototype } from "@/lib/prototype-context";

export default function ExpertSessionPage({
  params,
}: {
  params: Promise<{ sessionId: string }>;
}) {
  const { sessionId } = use(params);
  const { sessions } = usePrototype();
  const session = sessions.find((s) => s.id === sessionId);

  if (!session) {
    return (
      <div className="py-12 text-center">
        <p className="text-muted-foreground">Session not found.</p>
        <Link href="/contributor">
          <Button className="mt-4">Back to Home</Button>
        </Link>
      </div>
    );
  }

  return (
    <SessionDetail
      session={session}
      role="expert"
      backHref="/contributor"
      backLabel="Back to Home"
    />
  );
}
