import { Navigate, Outlet } from "react-router-dom";
import { getToken } from "../utils/storage";

// Pages that need a logged-in user
export function ProtectedRoute() {
  return getToken() ? <Outlet /> : <Navigate to="/login" replace />;
}

// Login/Register: send already logged-in users to the dashboard
export function PublicRoute() {
  return getToken() ? <Navigate to="/dashboard" replace /> : <Outlet />;
}
