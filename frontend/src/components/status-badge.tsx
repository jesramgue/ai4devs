import { ApplicationStatus } from "@/types/domain";

const statusColorMap: Record<ApplicationStatus, string> = {
  pending: "bg-slate-100 text-slate-700 ring-slate-200",
  applied: "bg-blue-100 text-blue-700 ring-blue-200",
  screening: "bg-amber-100 text-amber-700 ring-amber-200",
  interview: "bg-violet-100 text-violet-700 ring-violet-200",
  offer: "bg-emerald-100 text-emerald-700 ring-emerald-200",
  rejected: "bg-rose-100 text-rose-700 ring-rose-200",
};

interface StatusBadgeProps {
  status: ApplicationStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${statusColorMap[status]}`}
    >
      {status}
    </span>
  );
}
