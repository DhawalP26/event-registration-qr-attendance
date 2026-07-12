import { EventCard } from "../components/EventCard";
import { useAsync } from "../hooks/useAsync";
import { api } from "../api/client";
import type { Event } from "../types";

export function Events() {
  const { data, loading, error } = useAsync(() => api<{ events: Event[] }>("/events", { auth: false }));

  if (loading) return <p className="text-slate-600">Loading events...</p>;
  if (error) return <p className="text-rose-700">{error}</p>;

  return (
    <section>
      <div className="mb-5">
        <h1 className="text-2xl font-semibold text-slate-950">Available Events</h1>
        <p className="mt-1 text-sm text-slate-600">Browse campus events and register for a QR ticket.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {data?.events.map((event) => <EventCard event={event} key={event.id} />)}
      </div>
    </section>
  );
}
