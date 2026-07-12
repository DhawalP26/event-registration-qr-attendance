import { FormEvent, useCallback, useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { api } from "../api/client";
import { Alert } from "../components/Alert";
import { QRScanner } from "../components/QRScanner";
import { StatusBadge } from "../components/StatusBadge";
import { useAsync } from "../hooks/useAsync";
import type { Event, Registration, RegistrationStatus } from "../types";
import { formatDateTime } from "../utils/format";

type AttendanceData = {
  event: Event;
  counts: {
    totalRegistrations: number;
    checkedInCount: number;
    absentCount: number;
  };
  registrations: Registration[];
};

export function AdminAttendance() {
  const { eventId } = useParams();
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState<RegistrationStatus | "ALL">("ALL");
  const [qrToken, setQrToken] = useState(searchParams.get("token") ?? "");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);
  const { data, loading } = useAsync(
    () => api<AttendanceData>(`/events/${eventId}/attendance?status=${status}`),
    [eventId, status, refreshKey]
  );

  const submitToken = useCallback(
    async (token: string) => {
      if (!token.trim()) return;
      setMessage("");
      setError("");
      try {
        const cleanToken = token.includes("token=") ? new URL(token).searchParams.get("token") ?? token : token;
        await api(`/events/${eventId}/check-in`, {
          method: "POST",
          body: JSON.stringify({ qrToken: cleanToken.trim() })
        });
        setMessage("Check-in successful");
        setQrToken("");
        setRefreshKey((value) => value + 1);
      } catch (err) {
        setError((err as Error).message);
      }
    },
    [eventId]
  );

  useEffect(() => {
    if (qrToken && searchParams.get("token")) {
      submitToken(qrToken);
    }
  }, []);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    submitToken(qrToken);
  }

  if (loading) return <p className="text-slate-600">Loading attendance...</p>;
  if (!data) return <p className="text-rose-700">Attendance not found.</p>;

  return (
    <section className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold text-slate-950">{data.event.title} Attendance</h1>
        <p className="mt-1 text-sm text-slate-600">{formatDateTime(data.event.startsAt)}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="Registered" value={data.counts.totalRegistrations} />
        <Stat label="Checked in" value={data.counts.checkedInCount} />
        <Stat label="Absent" value={data.counts.absentCount} />
      </div>

      <div className="grid gap-5 lg:grid-cols-[360px_1fr]">
        <div className="space-y-4">
          <QRScanner onScan={submitToken} />
          <form onSubmit={handleSubmit} className="rounded-lg border border-slate-200 bg-white p-4">
            <label className="block text-sm font-medium text-slate-700">
              Manual QR token
              <input
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 font-mono text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                value={qrToken}
                onChange={(event) => setQrToken(event.target.value)}
                placeholder="Paste QR token"
              />
            </label>
            <button className="mt-3 rounded-md bg-slate-950 px-4 py-2 text-sm font-medium text-white">Check in</button>
          </form>
          <Alert message={message} type="success" />
          <Alert message={error} />
        </div>

        <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
          <div className="border-b border-slate-200 p-4">
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value as RegistrationStatus | "ALL")}
              className="rounded-md border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="ALL">All attendees</option>
              <option value="REGISTERED">Registered</option>
              <option value="CHECKED_IN">Checked in</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </div>
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Checked in</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {data.registrations.map((registration) => (
                <tr key={registration.id}>
                  <td className="px-4 py-3 font-medium text-slate-950">{registration.user?.name}</td>
                  <td className="px-4 py-3 text-slate-600">{registration.user?.email}</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={registration.status} />
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {registration.checkedInAt ? formatDateTime(registration.checkedInAt) : "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4">
      <p className="text-xs font-semibold uppercase text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-semibold text-slate-950">{value}</p>
    </div>
  );
}
