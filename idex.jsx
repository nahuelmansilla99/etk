import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  Bolt,
  Wallet,
  ShieldCheck,
  TrendingUp,
  Sun,
  Bell,
  Settings,
  ChevronRight,
  Receipt,
  MapPin,
  Gauge,
  BadgeCheck,
  Leaf,
  PlugZap,
  BarChart3,
  History,
  User,
  HelpCircle,
} from "lucide-react";

/**
ETK Wallet — Full Prototype (Tech Startup look)
This is a simplified, fixed version so the file compiles.
Replace mock data hooks with real API later.
*/

const RATE_ARS_PER_KWH = 120;
const kWhToArs = (kwh, rate = RATE_ARS_PER_KWH) => kwh * rate;

const useMockRealtime = () => {
  const [points, setPoints] = useState(() => {
    const now = Date.now();
    return Array.from({ length: 60 }, (_, i) => {
      const t = new Date(now - (59 - i) * 60_000);
      return {
        t: t.toLocaleTimeString("es-AR", {
          hour: "2-digit",
          minute: "2-digit",
        }),
        consumo: Math.max(0.05, 0.15 + Math.random() * 0.25),
        inyeccion: Math.random() < 0.2 ? Math.random() * 0.18 : 0,
        calidad: 0.9 + Math.random() * 0.2,
      };
    });
  });

  useEffect(() => {
    const id = setInterval(() => {
      setPoints((prev) => {
        const t = new Date();
        const consumo = Math.max(0.04, 0.12 + Math.random() * 0.33);
        const inyeccion = Math.random() < 0.25 ? Math.random() * 0.22 : 0;
        const calidad = 0.9 + Math.random() * 0.2;
        return [
          ...prev.slice(1),
          {
            t: t.toLocaleTimeString("es-AR", {
              hour: "2-digit",
              minute: "2-digit",
            }),
            consumo,
            inyeccion,
            calidad,
          },
        ];
      });
    }, 60_000);
    return () => clearInterval(id);
  }, []);

  return points;
};

const Badge = ({ children, tone = "slate" }) => {
  const tones = {
    slate: "bg-slate-900/5 text-slate-700 border-slate-200",
    green: "bg-emerald-500/10 text-emerald-700 border-emerald-200",
    amber: "bg-amber-500/10 text-amber-700 border-amber-200",
    red: "bg-rose-500/10 text-rose-700 border-rose-200",
    blue: "bg-sky-500/10 text-sky-700 border-sky-200",
    violet: "bg-violet-500/10 text-violet-700 border-violet-200",
  };
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium ${tones[tone]}`}
    >
      {children}
    </span>
  );
};

const StatCard = ({ icon: Icon, title, value, sub, tone = "slate", right }) => {
  const tones = {
    slate: "from-slate-50 to-white border-slate-200",
    green: "from-emerald-50 to-white border-emerald-200",
    amber: "from-amber-50 to-white border-amber-200",
    blue: "from-sky-50 to-white border-sky-200",
    violet: "from-violet-50 to-white border-violet-200",
  };
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border bg-gradient-to-b ${tones[tone]} p-4 shadow-sm`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-black/5">
            <Icon className="h-5 w-5 text-slate-800" />
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              {title}
            </div>
            <div className="mt-1 text-2xl font-bold text-slate-900">
              {value}
            </div>
            {sub && <div className="mt-0.5 text-xs text-slate-600">{sub}</div>}
          </div>
        </div>
        {right}
      </div>
    </div>
  );
};

const NavItem = ({ active, onClick, icon: Icon, label }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition ${
      active
        ? "bg-slate-900 text-white shadow"
        : "text-slate-700 hover:bg-slate-100"
    }`}
  >
    <Icon className="h-4 w-4" />
    {label}
  </button>
);

const ProgressRing = ({ value = 0, size = 120, stroke = 10 }) => {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.min(100, Math.max(0, value));
  const dash = (pct / 100) * c;
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          strokeWidth={stroke}
          className="fill-none stroke-slate-200"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          strokeWidth={stroke}
          className="fill-none stroke-slate-800 transition-[stroke-dashoffset]"
          style={{ strokeDasharray: c, strokeDashoffset: c - dash }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-2xl font-bold text-slate-900">
          {pct.toFixed(0)}%
        </div>
        <div className="text-xs text-slate-600">Calidad</div>
      </div>
    </div>
  );
};

export default function App() {
  const points = useMockRealtime();

  const totalConsumo = useMemo(
    () => points.reduce((s, p) => s + p.consumo, 0),
    [points]
  );
  const totalInyeccion = useMemo(
    () => points.reduce((s, p) => s + p.inyeccion, 0),
    [points]
  );
  const avgCalidad = useMemo(
    () =>
      points.reduce((s, p) => s + p.calidad, 0) / Math.max(1, points.length),
    [points]
  );

  return (
    <div className="min-h-screen bg-white p-6 text-slate-900">
      <header className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Bolt className="h-6 w-6 text-amber-500" />
          <h1 className="text-xl font-bold">ETK Wallet</h1>
          <Badge tone="green">Prototype</Badge>
        </div>
        <div className="flex items-center gap-3">
          <Bell className="h-5 w-5" />
          <User className="h-5 w-5" />
        </div>
      </header>

      <main className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <StatCard
              icon={Wallet}
              title="Billetera"
              value={`$ ${kWhToArs(totalConsumo).toFixed(0)}`}
              sub={`${totalConsumo.toFixed(2)} kWh consumidos`}
              tone="slate"
            />
            <StatCard
              icon={PlugZap}
              title="Inyección"
              value={`${totalInyeccion.toFixed(2)} kWh`}
              sub="Últimos 60 min"
              tone="green"
            />
            <StatCard
              icon={Gauge}
              title="Calidad"
              value={`${(avgCalidad * 100).toFixed(0)}%`}
              tone="violet"
            />
          </div>

          <div className="h-64 rounded-2xl border p-4">
            <h2 className="mb-2 text-sm font-semibold text-slate-600">
              Curva Live (mock)
            </h2>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={points}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="t" minTickGap={20} />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="consumo"
                  stroke="#f97316"
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="inyeccion"
                  stroke="#10b981"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl border p-4">
            <h3 className="mb-3 text-sm font-semibold text-slate-600">
              Estado
            </h3>
            <div className="flex items-center justify-between">
              <ProgressRing value={avgCalidad * 100} size={96} stroke={10} />
              <div className="ml-4 flex flex-col gap-2">
                <NavItem icon={History} label="Historial" active={false} />
                <NavItem icon={Settings} label="Ajustes" active={false} />
                <NavItem icon={HelpCircle} label="Ayuda" active={false} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border p-4">
            <h3 className="mb-2 text-sm font-semibold text-slate-600">
              Últimos puntos
            </h3>
            <div className="space-y-2 text-sm text-slate-700">
              {points.slice(-5).map((p, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="text-xs text-slate-500">{p.t}</div>
                  <div className="text-sm">
                    {p.consumo.toFixed(2)} kWh / {p.inyeccion.toFixed(2)} inyect
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
