import type {
  BlockStatus,
  ContributorStatus,
  PaymentStatus,
  QADecision,
  SessionStatus,
} from "./types";

type BadgeVariant = "default" | "secondary" | "destructive" | "outline";

export function sessionStatusVariant(status: SessionStatus): BadgeVariant {
  const map: Record<SessionStatus, BadgeVariant> = {
    Scheduled: "outline",
    Matched: "secondary",
    Recording: "default",
    Submitted: "secondary",
    "In QA": "default",
    Accepted: "default",
    Rejected: "destructive",
    Escalated: "outline",
  };
  return map[status];
}

export function sessionStatusClass(status: SessionStatus): string {
  const map: Record<SessionStatus, string> = {
    Scheduled: "bg-slate-100 text-slate-700 border-slate-200",
    Matched: "bg-blue-50 text-blue-700 border-blue-200",
    Recording: "bg-amber-50 text-amber-800 border-amber-200",
    Submitted: "bg-violet-50 text-violet-700 border-violet-200",
    "In QA": "bg-indigo-50 text-indigo-700 border-indigo-200",
    Accepted: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Rejected: "bg-red-50 text-red-700 border-red-200",
    Escalated: "bg-orange-50 text-orange-700 border-orange-200",
  };
  return map[status];
}

export function blockStatusClass(status: BlockStatus): string {
  const map: Record<BlockStatus, string> = {
    Open: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Filling: "bg-amber-50 text-amber-800 border-amber-200",
    Full: "bg-slate-100 text-slate-600 border-slate-200",
  };
  return map[status];
}

export function contributorStatusClass(status: ContributorStatus): string {
  const map: Record<ContributorStatus, string> = {
    Applied: "bg-slate-100 text-slate-700 border-slate-200",
    "Pending Verification": "bg-amber-50 text-amber-800 border-amber-200",
    Verified: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Paused: "bg-orange-50 text-orange-700 border-orange-200",
    Inactive: "bg-red-50 text-red-700 border-red-200",
  };
  return map[status];
}

export function paymentStatusClass(status: PaymentStatus): string {
  const map: Record<PaymentStatus, string> = {
    Pending: "bg-amber-50 text-amber-800 border-amber-200",
    Processing: "bg-blue-50 text-blue-700 border-blue-200",
    Approved: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Rejected: "bg-red-50 text-red-700 border-red-200",
  };
  return map[status];
}

export function qaDecisionClass(decision: QADecision): string {
  const map: Record<QADecision, string> = {
    Pending: "bg-slate-100 text-slate-700 border-slate-200",
    Accepted: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Rejected: "bg-red-50 text-red-700 border-red-200",
    Escalated: "bg-orange-50 text-orange-700 border-orange-200",
  };
  return map[decision];
}

export function applicationStatusClass(status: string): string {
  const map: Record<string, string> = {
    "Not applied": "bg-slate-100 text-slate-600 border-slate-200",
    Pending: "bg-amber-50 text-amber-800 border-amber-200",
    Accepted: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Rejected: "bg-red-50 text-red-700 border-red-200",
  };
  return map[status] ?? map["Not applied"];
}

export function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}
