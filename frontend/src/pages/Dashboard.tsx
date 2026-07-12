import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function Dashboard() {
  const { user } = useAuth();
  return <Navigate to={user?.role === "ADMIN" ? "/admin/events" : "/events"} replace />;
}
