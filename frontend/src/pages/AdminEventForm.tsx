import { FormEvent, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../api/client";
import { Alert } from "../components/Alert";
import { useAsync } from "../hooks/useAsync";
import type { Event } from "../types";
import { toDateTimeLocal } from "../utils/format";

const emptyForm = {
  title: "",
  description: "",
  venue: "",
  category: "",
  startsAt: "",
  endsAt: "",
  capacity: "50"
};

export function AdminEventForm() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(eventId);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const { data } = useAsync(
    () => (isEditing ? api<{ event: Event }>(`/events/${eventId}`) : Promise.resolve(null)),
    [eventId]
  );

  useEffect(() => {
    if (data?.event) {
      setForm({
        title: data.event.title,
        description: data.event.description,
        venue: data.event.venue,
        category: data.event.category,
        startsAt: toDateTimeLocal(data.event.startsAt),
        endsAt: toDateTimeLocal(data.event.endsAt),
        capacity: String(data.event.capacity)
      });
    }
  }, [data]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    const payload = {
      ...form,
      startsAt: new Date(form.startsAt).toISOString(),
      endsAt: new Date(form.endsAt).toISOString(),
      capacity: Number(form.capacity)
    };

    try {
      if (isEditing) {
        await api(`/events/${eventId}`, { method: "PATCH", body: JSON.stringify(payload) });
        navigate(`/admin/events/${eventId}`);
      } else {
        const result = await api<{ event: Event }>("/events", { method: "POST", body: JSON.stringify(payload) });
        navigate(`/admin/events/${result.event.id}`);
      }
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-semibold text-slate-950">{isEditing ? "Edit Event" : "Create Event"}</h1>
      <form onSubmit={handleSubmit} className="mt-5 grid gap-4">
        <Alert message={error} />
        <Field label="Title" value={form.title} onChange={(title) => setForm({ ...form, title })} />
        <label className="block text-sm font-medium text-slate-700">
          Description
          <textarea
            className="mt-1 min-h-28 w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
            value={form.description}
            onChange={(event) => setForm({ ...form, description: event.target.value })}
            required
          />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Venue" value={form.venue} onChange={(venue) => setForm({ ...form, venue })} />
          <Field label="Category" value={form.category} onChange={(category) => setForm({ ...form, category })} />
          <Field label="Starts at" type="datetime-local" value={form.startsAt} onChange={(startsAt) => setForm({ ...form, startsAt })} />
          <Field label="Ends at" type="datetime-local" value={form.endsAt} onChange={(endsAt) => setForm({ ...form, endsAt })} />
          <Field label="Capacity" type="number" value={form.capacity} onChange={(capacity) => setForm({ ...form, capacity })} />
        </div>
        <button className="w-fit rounded-md bg-slate-950 px-4 py-2 text-sm font-medium text-white">
          {isEditing ? "Save changes" : "Create event"}
        </button>
      </form>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text"
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}) {
  return (
    <label className="block text-sm font-medium text-slate-700">
      {label}
      <input
        className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required
      />
    </label>
  );
}
