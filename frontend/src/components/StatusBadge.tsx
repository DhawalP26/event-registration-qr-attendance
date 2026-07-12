import type { EventStatus, RegistrationStatus } from "../types";

export function StatusBadge({ status }: { status: EventStatus | RegistrationStatus }) {
  const styles: Record<string, string> = {
    UPCOMING: "bg-teal-50 text-teal-700 ring-teal-200",
    REGISTERED: "bg-sky-50 text-sky-700 ring-sky-200",
    CHECKED_IN: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    CANCELLED: "bg-rose-50 text-rose-700 ring-rose-200",
    COMPLETED: "bg-slate-100 text-slate-700 ring-slate-200"
  };

  return (
    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${styles[status]}`}>
      {status.replace("_", " ")}
    </span>
  );
}
