import { Navigate, useLocation } from "react-router-dom";
import type { ReactNode } from "react";
import { useAuth } from "../contexts/AuthContext";

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles?: string[];
}

export const getStoredUserRole = (): string | null => {
  if (typeof window === "undefined") {
    return null;
  }

  const savedUser = window.localStorage.getItem("user");

  if (!savedUser) {
    return null;
  }

  try {
    const user = JSON.parse(savedUser) as Record<string, unknown>;
    const role = (user.role as string | undefined) || (user.user_metadata as Record<string, unknown> | undefined)?.role;
    return role?.toString().toLowerCase() || null;
  } catch {
    return null;
  }
};

export const getDashboardPathForRole = (role: string | null) => {
  switch (role?.toLowerCase()) {
    case "super_admin":
    case "plant_manager":
    case "admin":
      return "/admin";
    case "operator":
      return "/operator";
    case "viewer":
      return "/viewer";
    default:
      return "/login";
  }
};

export function ProtectedRoute({
  children,
  allowedRoles = ["super_admin", "plant_manager", "admin", "operator", "viewer"],
}: ProtectedRouteProps) {
  const location = useLocation();
  const { isAuthenticated, user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  const role = user?.role?.toLowerCase();

  if (role && allowedRoles.some((entry) => entry.toLowerCase() === role)) {
    return <>{children}</>;
  }

  return <Navigate to="/unauthorized" replace state={{ from: location.pathname }} />;
}
