import { Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { AdminAttendance } from "./pages/AdminAttendance";
import { AdminEventDetail } from "./pages/AdminEventDetail";
import { AdminEventForm } from "./pages/AdminEventForm";
import { AdminEvents } from "./pages/AdminEvents";
import { Dashboard } from "./pages/Dashboard";
import { EventDetail } from "./pages/EventDetail";
import { Events } from "./pages/Events";
import { Login, Signup } from "./pages/Login";
import { MyRegistrations } from "./pages/MyRegistrations";
import { Ticket } from "./pages/Ticket";

export function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:eventId" element={<EventDetail />} />
          <Route path="/events/:eventId/register" element={<EventDetail />} />
          <Route path="/my-registrations" element={<MyRegistrations />} />
          <Route path="/ticket/:registrationId" element={<Ticket />} />
        </Route>
      </Route>
      <Route element={<ProtectedRoute role="ADMIN" />}>
        <Route element={<Layout />}>
          <Route path="/admin/events" element={<AdminEvents />} />
          <Route path="/admin/events/new" element={<AdminEventForm />} />
          <Route path="/admin/events/:eventId" element={<AdminEventDetail />} />
          <Route path="/admin/events/:eventId/edit" element={<AdminEventForm />} />
          <Route path="/admin/events/:eventId/attendance" element={<AdminAttendance />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
