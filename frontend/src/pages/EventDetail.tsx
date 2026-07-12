import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api } from "../api/client";
import { Alert } from "../components/Alert";
import { StatusBadge } from "../components/StatusBadge";
import { useAuth } from "../context/AuthContext";
import { useAsync } from "../hooks/useAsync";
import type { Event, Registration } from "../types";
import { formatDateTime } from "../utils/format";

export function EventDetail() {
  const { eventId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const { data, loading } = useAsync(() => api<{ event: Event }>(`/events/${eventId}`, { auth: false }), [eventId]);

  async function register() {
    setMessage("");
    setError("");
    try {
      const result = await api<{ registration: Registration }>(`/events/${eventId}/register`, { method: "POST" });
      setMessage("Registration successful. Your QR ticket is ready.");
      navigate(`/ticket/${result.registration.id}`);
    } catch (err) {
      setError((err as Error).message);
    }
  }

  if (loading) return <p className="text-slate-600">Loading event...</p>;
  if (!data) return <p className="text-rose-700">Event not found.</p>;

  const { event } = data;
  const full = (event.registrationsCount ?? 0) >= event.capacity;
  const canRegister = user?.role === "STUDENT" && event.status === "UPCOMING" && !full && new Date(event.startsAt) > new Date();

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-teal-700">{event.category}</p>
          <h1 className="mt-1 text-3xl font-semibold text-slate-950">{event.title}</h1>
        </div>
        <StatusBadge status={event.status} />
      </div>
      <p className="mt-5 text-slate-700">{event.description}</p>
      <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
        <Info label="Venue" value={event.venue} />
        <Info label="Starts" value={formatDateTime(event.startsAt)} />
        <Info label="Ends" value={formatDateTime(event.endsAt)} />
        <Info label="Capacity" value={`${event.registrationsCount ?? 0}/${event.capacity} registered`} />
      </dl>
      <div className="mt-6 space-y-3">
        <Alert message={message} type="success" />
        <Alert message={error} />
        {user ? (
          <button
            type="button"
            disabled={!canRegister}
            onClick={register}
            className="rounded-md bg-slate-950 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            Register for event
          </button>
        ) : (
          <Link to="/login" className="inline-flex rounded-md bg-slate-950 px-4 py-2 text-sm font-medium text-white">
            Login to register
          </Link>
        )}
      </div>
    </section>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md bg-slate-50 p-3">
      <dt className="text-xs font-semibold uppercase text-slate-500">{label}</dt>
      <dd className="mt-1 font-medium text-slate-900">{value}</dd>
    </div>
  );
}
