import { Download } from "lucide-react";
import { useParams } from "react-router-dom";
import { api } from "../api/client";
import { StatusBadge } from "../components/StatusBadge";
import { useAsync } from "../hooks/useAsync";
import type { Registration } from "../types";
import { formatDateTime } from "../utils/format";

export function Ticket() {
  const { registrationId } = useParams();
  const { data, loading, error } = useAsync(
    () => api<{ registration: Registration; qrCodeDataUrl: string; qrToken: string }>(`/registrations/${registrationId}/ticket`),
    [registrationId]
  );

  if (loading) return <p className="text-slate-600">Loading ticket...</p>;
  if (error) return <p className="text-rose-700">{error}</p>;
  if (!data) return null;

  const { registration } = data;

  return (
    <section className="mx-auto max-w-xl rounded-lg border border-slate-200 bg-white p-6 text-center shadow-sm">
      <StatusBadge status={registration.status} />
      <h1 className="mt-4 text-2xl font-semibold text-slate-950">{registration.event.title}</h1>
      <p className="mt-1 text-sm text-slate-600">{formatDateTime(registration.event.startsAt)}</p>
      <img src={data.qrCodeDataUrl} alt="QR ticket" className="mx-auto mt-6 h-64 w-64" />
      <p className="mt-4 break-all rounded-md bg-slate-50 p-3 font-mono text-xs text-slate-700">{data.qrToken}</p>
      <a
        href={data.qrCodeDataUrl}
        download={`${registration.event.title}-ticket.png`}
        className="mt-5 inline-flex items-center gap-2 rounded-md bg-slate-950 px-4 py-2 text-sm font-medium text-white"
      >
        <Download className="h-4 w-4" />
        Download QR
      </a>
    </section>
  );
}
