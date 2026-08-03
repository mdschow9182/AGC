import { useNavigate } from "react-router-dom";
import { ShieldAlert, LogOut, LayoutDashboard } from "lucide-react";

export default function Unauthorized() {
  const navigate = useNavigate();

  const handleLogout = () => {
    window.localStorage.removeItem("token");
    window.localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-white">
      <div className="w-full max-w-md rounded-3xl border border-emerald-500/20 bg-slate-900/80 p-8 text-center shadow-2xl shadow-emerald-950/40">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-300">
          <ShieldAlert className="h-7 w-7" />
        </div>
        <p className="mt-5 text-sm uppercase tracking-[0.35em] text-emerald-400">Access Restricted</p>
        <h1 className="mt-4 text-3xl font-semibold">Access Denied</h1>
        <p className="mt-3 text-sm leading-6 text-slate-300">
          Your current role does not have permission to view this section.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-500"
            onClick={() => navigate("/dashboard")}
          >
            <LayoutDashboard className="h-4 w-4" />
            Go to Dashboard
          </button>
          <button
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-800"
            onClick={handleLogout}
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
