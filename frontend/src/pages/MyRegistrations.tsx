import { Link } from "react-router-dom";
import { api } from "../api/client";
import { StatusBadge } from "../components/StatusBadge";
import { useAsync } from "../hooks/useAsync";
import type { Registration } from "../types";
import { formatDateTime } from "../utils/format";

export function MyRegistrations() {
  const { data, loading, error } = useAsync(() => api<{ registrations: Registration[] }>("/me/registrations"));

  if (loading) return <p className="text-slate-600">Loading tickets...</p>;
  if (error) return <p className="text-rose-700">{error}</p>;

  return (
    <section>
      <h1 className="text-2xl font-semibold text-slate-950">My Registrations</h1>
      <div className="mt-5 space-y-3">
        {data?.registrations.map((registration) => (
          <div key={registration.id} className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-slate-200 bg-white p-4">
            <div>
              <h2 className="font-semibold text-slate-950">{registration.event.title}</h2>
              <p className="mt-1 text-sm text-slate-600">{formatDateTime(registration.event.startsAt)}</p>
            </div>
            <div className="flex items-center gap-3">
              <StatusBadge status={registration.status} />
              <Link to={`/ticket/${registration.id}`} className="rounded-md bg-slate-950 px-3 py-2 text-sm font-medium text-white">
                Ticket
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
