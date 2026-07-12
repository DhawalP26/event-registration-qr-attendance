export function Alert({ message, type = "error" }: { message: string; type?: "error" | "success" }) {
  if (!message) return null;

  return (
    <div
      className={`rounded-md border px-4 py-3 text-sm ${
        type === "success" ? "border-emerald-200 bg-emerald-50 text-emerald-700" : "border-rose-200 bg-rose-50 text-rose-700"
      }`}
    >
      {message}
    </div>
  );
}
