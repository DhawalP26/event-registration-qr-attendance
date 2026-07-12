import { Download, Pencil, Users } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api, apiUrl, getToken } from "../api/client";
import { Alert } from "../components/Alert";
import { StatusBadge } from "../components/StatusBadge";
import { useAsync } from "../hooks/useAsync";
import type { Event, Registration } from "../types";
import { formatDateTime } from "../utils/format";
import { useState } from "react";

export function AdminEventDetail() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const { data, loading, setData } = useAsync(
    () => api<{ event: Event }>(`/events/${eventId}`).then(async (eventData) => {
      const registrations = await api<{ registrations: Registration[] }>(`/events/${eventId}/registrations`);
      return { ...eventData, registrations: registrations.registrations };
    }),
    [eventId]
  );

  async function cancelEvent() {
    setError("");
    try {
      const result = await api<{ event: Event }>(`/events/${eventId}`, { method: "DELETE" });
      if (data) setData({ ...data, event: result.event });
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function exportCsv() {
    const token = getToken();
    const response = await fetch(apiUrl(`/events/${eventId}/export.csv`), {
      headers: token ? { Authorization: `Bearer ${token}` } : {}
    });
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `event-${eventId}-attendees.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  if (loading) return <p className="text-slate-600">Loading event...</p>;
  if (!data) return <p className="text-rose-700">Event not found.</p>;

  const checkedIn = data.registrations.filter((item) => item.status === "CHECKED_IN").length;

  return (
    <section className="space-y-5">
      <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <StatusBadge status={data.event.status} />
            <h1 className="mt-3 text-2xl font-semibold text-slate-950">{data.event.title}</h1>
            <p className="mt-1 text-sm text-slate-600">{formatDateTime(data.event.startsAt)} · {data.event.venue}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to={`/admin/events/${eventId}/edit`} className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-3 py-2 text-sm font-medium">
              <Pencil className="h-4 w-4" />
              Edit
            </Link>
            <button onClick={exportCsv} className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-3 py-2 text-sm font-medium">
              <Download className="h-4 w-4" />
              CSV
            </button>
            <Link to={`/admin/events/${eventId}/attendance`} className="inline-flex items-center gap-2 rounded-md bg-slate-950 px-3 py-2 text-sm font-medium text-white">
              <Users className="h-4 w-4" />
              Attendance
            </Link>
          </div>
        </div>
        <Alert message={error} />
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <Stat label="Registrations" value={data.registrations.length} />
          <Stat label="Checked in" value={checkedIn} />
          <Stat label="Absent" value={data.registrations.length - checkedIn} />
        </div>
        <button onClick={cancelEvent} className="mt-5 rounded-md border border-rose-300 px-3 py-2 text-sm font-medium text-rose-700">
          Cancel event
        </button>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-md bg-slate-50 p-4">
      <p className="text-xs font-semibold uppercase text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-semibold text-slate-950">{value}</p>
    </div>
  );
}
