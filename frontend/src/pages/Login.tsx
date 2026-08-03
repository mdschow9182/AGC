import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { Loader2, ShieldCheck, Sparkles } from "lucide-react";

type AuthMode = "login" | "register";
type UserRole = "super_admin" | "plant_manager" | "operator" | "viewer";

export default function Login() {
  const navigate = useNavigate();
  const { login, register, isAuthenticated } = useAuth();

  const [mode, setMode] = useState<AuthMode>("login");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [role, setRole] = useState<UserRole>("operator");

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      if (mode === "register") {
        await register(email, password, role);
        setSuccess("Registration Successful. Please Login.");
        setMode("login");
      } else {
        await login(email, password);
      }
    } catch (err: any) {
      console.error(err);
      const message = err.message || "Authentication Failed";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.16),transparent_25%),linear-gradient(135deg,_#020617_0%,_#0f172a_45%,_#111827_100%)] px-4 py-10 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl items-center justify-center">
        <div className="grid w-full gap-8 rounded-[32px] border border-slate-800 bg-slate-900/70 p-6 shadow-2xl shadow-emerald-950/30 backdrop-blur md:grid-cols-[0.9fr_1.1fr] md:p-10">
          <div className="hidden flex-col justify-between rounded-3xl border border-emerald-500/20 bg-slate-950/70 p-8 md:flex">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-300">
                <ShieldCheck className="h-4 w-4" />
                Secure AGC Workspace
              </div>
              <h1 className="mt-6 text-4xl font-semibold leading-tight text-white">
                Intelligent monitoring for modern biogas operations.
              </h1>
              <p className="mt-4 text-lg leading-8 text-slate-400">
                Access the SaaS dashboard for live telemetry, alerts, analytics, and maintenance workflows.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-emerald-500/15 p-2 text-emerald-300">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-white">AI-powered Reliability</p>
                  <p className="text-sm text-slate-400">Predictive insights with industrial-grade monitoring.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-950/80 p-8 shadow-xl shadow-slate-950/40">
            <div className="text-center">
              <h2 className="text-3xl font-semibold text-white">
                {mode === "login" ? "Welcome back" : "Create an account"}
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                {mode === "login"
                  ? "Sign in to launch your AGC dashboard"
                  : "Register to start monitoring your plant"}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none ring-0 transition focus:border-emerald-400"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none ring-0 transition focus:border-emerald-400"
                  placeholder="Enter your password"
                />
              </div>

              {mode === "register" && (
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-300">Role</label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as UserRole)}
                    className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-400"
                  >
                    <option value="super_admin">Super Admin</option>
                    <option value="plant_manager">Plant Manager</option>
                    <option value="operator">Operator</option>
                    <option value="viewer">Viewer</option>
                  </select>
                </div>
              )}

              <div className="flex items-center justify-between text-sm text-slate-400">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="h-4 w-4 rounded border-slate-700 bg-slate-900" />
                  Remember me
                </label>
                <a href="#" className="text-emerald-300 transition hover:text-emerald-200">Forgot password?</a>
              </div>

              {error && <div className="rounded-2xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">{error}</div>}
              {success && <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-300">{success}</div>}

              <button
                disabled={loading}
                className="flex w-full items-center justify-center rounded-2xl bg-emerald-500 px-4 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Please wait...
                  </span>
                ) : mode === "login" ? (
                  "Login"
                ) : (
                  "Create Account"
                )}
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-slate-400">
              {mode === "login" ? (
                <button
                  className="font-medium text-emerald-300 transition hover:text-emerald-200"
                  onClick={() => {
                    setMode("register");
                    setError("");
                    setSuccess("");
                  }}
                >
                  Need an account? Register
                </button>
              ) : (
                <button
                  className="font-medium text-emerald-300 transition hover:text-emerald-200"
                  onClick={() => {
                    setMode("login");
                    setError("");
                    setSuccess("");
                  }}
                >
                  Already have an account? Login
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}