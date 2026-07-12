import { Calendar, MapPin, Users } from "lucide-react";
import { Link } from "react-router-dom";
import type { Event } from "../types";
import { formatDateTime } from "../utils/format";
import { StatusBadge } from "./StatusBadge";

export function EventCard({ event }: { event: Event }) {
  const seatsLeft = event.capacity - (event.registrationsCount ?? 0);

  return (
    <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">{event.category}</p>
          <h3 className="mt-1 text-lg font-semibold text-slate-950">{event.title}</h3>
        </div>
        <StatusBadge status={event.status} />
      </div>
      <p className="mt-3 line-clamp-2 text-sm text-slate-600">{event.description}</p>
      <div className="mt-4 space-y-2 text-sm text-slate-600">
        <p className="flex items-center gap-2">
          <Calendar className="h-4 w-4" />
          {formatDateTime(event.startsAt)}
        </p>
        <p className="flex items-center gap-2">
          <MapPin className="h-4 w-4" />
          {event.venue}
        </p>
        <p className="flex items-center gap-2">
          <Users className="h-4 w-4" />
          {Math.max(seatsLeft, 0)} seats left
        </p>
      </div>
      <Link
        to={`/events/${event.id}`}
        className="mt-5 inline-flex rounded-md bg-slate-950 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
      >
        View event
      </Link>
    </article>
  );
}
