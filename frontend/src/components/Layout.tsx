import { CalendarDays, LogOut, QrCode, ShieldCheck, Ticket } from "lucide-react";
import type { ReactNode } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link to="/dashboard" className="flex items-center gap-2 font-semibold text-slate-950">
            <QrCode className="h-6 w-6 text-teal-600" />
            Campus QR Attendance
          </Link>
          {user ? (
            <div className="flex items-center gap-3">
              <span className="hidden text-sm text-slate-600 sm:inline">
                {user.name} · {user.role}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </div>
          ) : null}
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-6 md:grid-cols-[220px_1fr]">
        <nav className="flex gap-2 overflow-x-auto md:block md:space-y-2">
          <NavItem to="/events" icon={<CalendarDays className="h-4 w-4" />} label="Events" />
          <NavItem to="/my-registrations" icon={<Ticket className="h-4 w-4" />} label="My Tickets" />
          {user?.role === "ADMIN" ? (
            <NavItem to="/admin/events" icon={<ShieldCheck className="h-4 w-4" />} label="Admin" />
          ) : null}
        </nav>
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function NavItem({ to, icon, label }: { to: string; icon: ReactNode; label: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium ${
          isActive ? "bg-slate-950 text-white" : "text-slate-700 hover:bg-slate-100"
        }`
      }
    >
      {icon}
      {label}
    </NavLink>
  );
}
