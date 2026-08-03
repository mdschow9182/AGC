import { ArrowRight, Cpu, Gauge, Sparkles, ShieldCheck, Radio, Database, Brain, Zap } from "lucide-react";

const stats = [
  { value: "99.8%", label: "Uptime" },
  { value: "24/7", label: "Monitoring" },
  { value: "15 min", label: "Prediction Window" },
  { value: "3x", label: "Faster Response" },
];

const features = [
  { title: "Live Monitoring", description: "Track gas flow, temperature, pressure, and sensor health in real time.", icon: Gauge },
  { title: "Predictive Maintenance", description: "Avoid failures with AI-driven anomaly detection and early warnings.", icon: ShieldCheck },
  { title: "AI Analytics", description: "Turn efficiency and emissions data into actionable operational insights.", icon: Brain },
  { title: "Remote Monitoring", description: "Keep plants connected across locations with cloud-first visibility.", icon: Radio },
  { title: "Cloud Dashboard", description: "Access your operational dashboard anywhere from a secure SaaS workspace.", icon: Cpu },
  { title: "Sensor Integration", description: "Seamlessly combine ESP32 devices, MQTT telemetry, and industrial protocols.", icon: Zap },
  { title: "Alerts", description: "Trigger instant notifications for abnormal conditions and compliance events.", icon: Sparkles },
  { title: "Reports", description: "Generate high-quality reports for maintenance, efficiency, and performance.", icon: Database },
];

const industries = ["Biogas Plants", "Bio CNG Plants", "Waste Management", "Organic Fertilizer Plants"];
const stack = ["ESP32", "MQTT", "React", "Node.js", "MongoDB", "Supabase", "AI", "IoT"];

export function SaaSSection() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.18),transparent_25%),linear-gradient(135deg,_#020617_0%,_#0f172a_55%,_#111827_100%)] text-slate-100">
      <section className="mx-auto flex max-w-7xl flex-col px-6 py-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-300">
              <Sparkles className="h-4 w-4" />
              AI Powered Smart Biogas Monitoring Platform
            </div>
            <h1 className="mt-6 text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              Professional industrial IoT operations for every biogas facility.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              AGC unifies live sensor telemetry, predictive maintenance, and executive reporting into one secure SaaS platform designed for modern biogas, CNG, and waste-to-energy environments.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="/login" className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400">
                Get Started <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#about" className="rounded-full border border-slate-700 px-6 py-3 font-semibold text-slate-100 transition hover:border-emerald-400 hover:text-emerald-300">
                Learn More
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-emerald-500/20 bg-slate-900/70 p-6 shadow-2xl shadow-emerald-950/30 backdrop-blur">
            <div className="flex items-center justify-between text-sm text-slate-400">
              <span>Live Plant Health</span>
              <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 font-medium text-emerald-300">Operational</span>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                ["Biogas Yield", "+12.4%"],
                ["Energy Efficiency", "94%"],
                ["Alert Response", "2.1 min"],
                ["Carbon Reduction", "18%"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                  <p className="text-sm text-slate-400">{label}</p>
                  <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/50 p-8 shadow-xl shadow-slate-950/30">
          <h2 className="text-3xl font-semibold text-white">Why AGC</h2>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-300">
            AGC combines AIoT and IIoT capabilities to monitor industrial biogas assets, predict maintenance needs, and present unified cloud dashboards for plant operators, managers, and executives.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 transition hover:border-emerald-400/40 hover:shadow-lg hover:shadow-emerald-950/20">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-300">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-xl font-semibold text-white">{feature.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-400">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/50 p-8">
            <h2 className="text-3xl font-semibold text-white">Industries</h2>
            <div className="mt-6 flex flex-wrap gap-3">
              {industries.map((industry) => (
                <span key={industry} className="rounded-full border border-slate-700 bg-slate-950/70 px-4 py-2 text-sm text-slate-300">
                  {industry}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900/50 p-8">
            <h2 className="text-3xl font-semibold text-white">Technology Stack</h2>
            <div className="mt-6 flex flex-wrap gap-3">
              {stack.map((item) => (
                <span key={item} className="rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-300">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid gap-4 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-6 text-center">
              <p className="text-3xl font-semibold text-white">{stat.value}</p>
              <p className="mt-2 text-sm text-emerald-200">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <footer id="contact" className="mx-auto flex max-w-7xl flex-col gap-4 border-t border-slate-800 px-6 py-10 text-sm text-slate-400 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="font-semibold text-slate-200">Contact AGC</p>
          <p className="mt-1">hello@agcplatform.com</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <a href="https://github.com" className="transition hover:text-emerald-300">GitHub</a>
          <a href="/login" className="transition hover:text-emerald-300">Sign In</a>
        </div>
        <p>© 2026 AgroGas Cluster. All rights reserved.</p>
      </footer>
    </div>
  );
}
