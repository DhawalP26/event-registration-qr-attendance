import { Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { api } from "../api/client";
import { StatusBadge } from "../components/StatusBadge";
import { useAsync } from "../hooks/useAsync";
import type { Event } from "../types";
import { formatDateTime } from "../utils/format";

export function AdminEvents() {
  const { data, loading, error } = useAsync(() => api<{ events: Event[] }>("/events"));

  if (loading) return <p className="text-slate-600">Loading admin events...</p>;
  if (error) return <p className="text-rose-700">{error}</p>;

  return (
    <section>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-slate-950">Admin Events</h1>
          <p className="mt-1 text-sm text-slate-600">Create events and manage attendance.</p>
        </div>
        <Link to="/admin/events/new" className="inline-flex items-center gap-2 rounded-md bg-slate-950 px-4 py-2 text-sm font-medium text-white">
          <Plus className="h-4 w-4" />
          New event
        </Link>
      </div>

      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Event</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Capacity</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {data?.events.map((event) => (
              <tr key={event.id}>
                <td className="px-4 py-3 font-medium text-slate-950">{event.title}</td>
                <td className="px-4 py-3 text-slate-600">{formatDateTime(event.startsAt)}</td>
                <td className="px-4 py-3 text-slate-600">
                  {event.registrationsCount ?? 0}/{event.capacity}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={event.status} />
                </td>
                <td className="px-4 py-3">
                  <Link className="font-medium text-teal-700" to={`/admin/events/${event.id}`}>
                    Manage
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
