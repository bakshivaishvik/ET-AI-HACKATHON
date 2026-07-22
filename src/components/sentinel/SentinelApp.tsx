import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, Factory, MapPin, Route as RouteIcon, Brain, Camera, HeartPulse,
  MessageSquare, Lightbulb, Timer, GitBranch, Siren, History, ShieldCheck, BarChart3,
  Search, Bell, Wind, CloudSun, Radio, Activity, AlertTriangle, ChevronRight,
} from "lucide-react";
import {
  KPI, MACHINES, HAZARD_ZONES, ALERTS, INCIDENT_TIMELINE, RISK_FORECAST,
  WEEKLY_INCIDENTS, DEPT_COMPARE, CV_FEEDS, AI_FACTORS, COMPLIANCE, COPILOT_SEED,
} from "@/lib/sentinel/mock";
import { useLiveWorkers, useTicker } from "@/lib/sentinel/hooks";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Line, LineChart,
  PolarAngleAxis, RadialBar, RadialBarChart, ResponsiveContainer, Tooltip,
  XAxis, YAxis, Legend,
} from "recharts";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { ScrollArea } from "@/components/ui/scroll-area";

type ModuleKey =
  | "dashboard" | "twin" | "personnel" | "evac" | "risk" | "cv" | "wearables"
  | "copilot" | "xai" | "predict" | "counterfactual" | "emergency"
  | "reconstruction" | "compliance" | "analytics";

const NAV: { key: ModuleKey; label: string; icon: any; group: string }[] = [
  { key: "dashboard", label: "Executive Dashboard", icon: LayoutDashboard, group: "Overview" },
  { key: "twin", label: "Digital Twin", icon: Factory, group: "Operations" },
  { key: "personnel", label: "Personnel Localization", icon: MapPin, group: "Operations" },
  { key: "evac", label: "Intelligent Evacuation", icon: RouteIcon, group: "Response" },
  { key: "risk", label: "Compound Risk Engine", icon: Brain, group: "AI" },
  { key: "cv", label: "Computer Vision", icon: Camera, group: "AI" },
  { key: "wearables", label: "Smart Wearables", icon: HeartPulse, group: "Sensors" },
  { key: "copilot", label: "AI Safety Copilot", icon: MessageSquare, group: "AI" },
  { key: "xai", label: "Explainable AI", icon: Lightbulb, group: "AI" },
  { key: "predict", label: "Predictive Timeline", icon: Timer, group: "AI" },
  { key: "counterfactual", label: "Counterfactual Sim", icon: GitBranch, group: "AI" },
  { key: "emergency", label: "Emergency Response", icon: Siren, group: "Response" },
  { key: "reconstruction", label: "Incident Reconstruction", icon: History, group: "Records" },
  { key: "compliance", label: "Safety Compliance", icon: ShieldCheck, group: "Records" },
  { key: "analytics", label: "Analytics", icon: BarChart3, group: "Records" },
];

export default function SentinelApp() {
  const [active, setActive] = useState<ModuleKey>("dashboard");
  const groups = useMemo(() => {
    const g: Record<string, typeof NAV> = {};
    NAV.forEach(n => { (g[n.group] ||= []).push(n); });
    return g;
  }, []);

  return (
    <div className="min-h-screen w-full text-foreground">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 w-64 border-r border-border/60 bg-sidebar/95 backdrop-blur">
        <div className="flex items-center gap-3 px-5 py-5 border-b border-border/60">
          <div className="relative h-9 w-9 rounded-md bg-gradient-to-br from-primary to-destructive flex items-center justify-center glow-primary">
            <ShieldCheck className="h-5 w-5 text-primary-foreground" />
            <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-safe animate-blink" />
          </div>
          <div>
            <div className="text-sm font-bold tracking-wide">SENTINEL</div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Industrial Safety OS</div>
          </div>
        </div>
        <ScrollArea className="h-[calc(100vh-72px)] px-2 py-3">
          {Object.entries(groups).map(([grp, items]) => (
            <div key={grp} className="mb-3">
              <div className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground/80">{grp}</div>
              {items.map(item => {
                const Icon = item.icon;
                const isActive = active === item.key;
                return (
                  <button
                    key={item.key}
                    onClick={() => setActive(item.key)}
                    className={`group flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm transition-all ${
                      isActive
                        ? "bg-primary/15 text-foreground shadow-[inset_0_0_0_1px_var(--color-primary)]"
                        : "text-sidebar-foreground hover:bg-sidebar-accent"
                    }`}
                  >
                    <Icon className={`h-4 w-4 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
                    <span className="truncate">{item.label}</span>
                    {isActive && <ChevronRight className="ml-auto h-4 w-4 text-primary" />}
                  </button>
                );
              })}
            </div>
          ))}
          <div className="mt-4 mx-3 rounded-md border border-primary/30 bg-primary/5 p-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-primary">
              <AlertTriangle className="h-3.5 w-3.5" /> ACTIVE INCIDENT
            </div>
            <div className="mt-1 text-xs text-muted-foreground">Gas leak — Tank Farm A</div>
            <div className="mt-2 text-[10px] font-mono text-primary/80 animate-blink">RESPONSE MODE ARMED</div>
          </div>
        </ScrollArea>
      </aside>

      {/* Main */}
      <main className="ml-64">
        <TopBar />
        <div className="p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              {active === "dashboard" && <Dashboard />}
              {active === "twin" && <DigitalTwin />}
              {active === "personnel" && <Personnel />}
              {active === "evac" && <Evacuation />}
              {active === "risk" && <RiskEngine />}
              {active === "cv" && <ComputerVision />}
              {active === "wearables" && <Wearables />}
              {active === "copilot" && <Copilot />}
              {active === "xai" && <ExplainableAI />}
              {active === "predict" && <PredictiveTimeline />}
              {active === "counterfactual" && <Counterfactual />}
              {active === "emergency" && <Emergency />}
              {active === "reconstruction" && <Reconstruction />}
              {active === "compliance" && <Compliance />}
              {active === "analytics" && <Analytics />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

/* ---------------- Top bar ---------------- */
function TopBar() {
  const [time, setTime] = useState<string>("--:--:--");
  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString("en-GB"));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="sticky top-0 z-20 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="flex items-center gap-4 px-6 py-3">
        <div className="flex items-center gap-2 rounded-md border border-border bg-panel/60 px-3 py-1.5 text-xs">
          <span className="h-2 w-2 rounded-full bg-safe animate-blink" />
          <span className="font-mono text-muted-foreground">SITE</span>
          <span className="font-semibold">Refinery North — Sector 4</span>
        </div>
        <div className="hidden md:flex items-center gap-2 rounded-md border border-border bg-panel/60 px-3 py-1.5 text-xs font-mono text-muted-foreground">
          <Radio className="h-3.5 w-3.5 text-primary" /> {WORKERS_ONLINE()} devices • 128 sensors • 12 cams
        </div>
        <div className="ml-auto flex items-center gap-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search workers, machines, permits…" className="pl-8 w-72 bg-panel/60 border-border" />
          </div>
          <Button variant="outline" size="sm" className="border-border bg-panel/60">
            <Bell className="h-4 w-4" />
            <span className="ml-1 text-xs">{KPI.activeAlerts}</span>
          </Button>
          <div className="hidden md:flex items-center gap-2 rounded-md border border-border bg-panel/60 px-3 py-1.5 text-xs">
            <CloudSun className="h-4 w-4 text-warn" />
            <span className="font-mono">{KPI.weather.temp}°C</span>
            <span className="text-muted-foreground">{KPI.weather.cond}</span>
            <Wind className="ml-2 h-4 w-4 text-info" />
            <span className="font-mono">{KPI.wind.speed} km/h {KPI.wind.dir}</span>
          </div>
          <div className="rounded-md bg-panel/60 border border-border px-3 py-1.5 text-xs font-mono text-primary">{time}</div>
        </div>
      </div>
    </div>
  );
}
function WORKERS_ONLINE() { return KPI.workersOnSite; }

/* ---------------- Shared bits ---------------- */
function SectionHeader({ title, subtitle, right }: { title: string; subtitle?: string; right?: React.ReactNode }) {
  return (
    <div className="mb-5 flex items-end justify-between">
      <div>
        <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-primary">Sentinel Module</div>
        <h1 className="mt-1 text-2xl font-bold tracking-tight">{title}</h1>
        {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {right}
    </div>
  );
}

function GlassCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`glass rounded-xl ${className}`}>{children}</div>;
}

function StatusDot({ level }: { level: "safe" | "warn" | "danger" | "info" }) {
  const cls = level === "safe" ? "bg-safe" : level === "warn" ? "bg-warn" : level === "danger" ? "bg-danger" : "bg-info";
  return <span className={`inline-block h-2 w-2 rounded-full ${cls} ${level === "danger" ? "animate-blink" : ""}`} />;
}

/* ---------------- 1. Dashboard ---------------- */
function Dashboard() {
  const workers = useLiveWorkers();
  const kpiCards = [
    { label: "Plant Safety Score", value: KPI.plantSafetyScore, suffix: "/100", tone: "safe", spark: [70, 72, 68, 74, 76, 75, 78] },
    { label: "Overall Risk", value: KPI.overallRisk, suffix: "%", tone: "danger", spark: [40, 45, 48, 55, 58, 60, 62] },
    { label: "Workers On Site", value: KPI.workersOnSite, tone: "info", spark: [38, 40, 41, 42, 42, 42, 42] },
    { label: "Workers In Danger Zone", value: KPI.workersInDanger, tone: "danger", spark: [1, 1, 2, 3, 4, 5, 6] },
    { label: "Active Alerts", value: KPI.activeAlerts, tone: "warn", spark: [2, 3, 3, 4, 5, 6, 7] },
    { label: "Critical Equipment", value: KPI.criticalEquipment, tone: "danger", spark: [0, 1, 1, 2, 2, 3, 3] },
    { label: "Incidents Today", value: KPI.incidentsToday, tone: "warn", spark: [0, 0, 1, 1, 1, 2, 2] },
    { label: "AI Recommendations", value: KPI.aiRecommendations, tone: "info", spark: [1, 2, 3, 3, 4, 5, 5] },
  ] as const;

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Executive Command Center"
        subtitle="Live plant safety posture across IoT, SCADA, wearables and AI."
        right={<Badge className="bg-danger/20 text-danger border border-danger/40"><StatusDot level="danger" /> <span className="ml-2">ALERT: Gas leak T-101</span></Badge>}
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {kpiCards.map(k => <KpiCard key={k.label} {...k} />)}
      </div>

      <div className="grid grid-cols-12 gap-4">
        <GlassCard className="col-span-12 lg:col-span-8 p-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="text-sm font-semibold">Compound Risk — 60 min forecast</div>
              <div className="text-xs text-muted-foreground">Model: Sentinel-Fusion v4.2 • confidence 92%</div>
            </div>
            <Badge variant="outline" className="border-primary/40 text-primary">LIVE</Badge>
          </div>
          <div className="h-64">
            <ResponsiveContainer>
              <AreaChart data={RISK_FORECAST}>
                <defs>
                  <linearGradient id="rg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.7} />
                    <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-danger)" stopOpacity={0.6} />
                    <stop offset="100%" stopColor="var(--color-danger)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--color-grid-line)" strokeDasharray="3 3" />
                <XAxis dataKey="t" stroke="var(--color-muted-foreground)" fontSize={11} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={11} />
                <Tooltip contentStyle={{ background: "var(--color-panel)", border: "1px solid var(--color-border)", borderRadius: 8 }} />
                <Area type="monotone" dataKey="gas" stroke="var(--color-danger)" fill="url(#gg)" strokeWidth={2} />
                <Area type="monotone" dataKey="risk" stroke="var(--color-primary)" fill="url(#rg)" strokeWidth={2.5} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="col-span-12 lg:col-span-4 p-5">
          <div className="text-sm font-semibold mb-2">Live Alerts</div>
          <ul className="space-y-2 max-h-72 overflow-auto pr-1">
            {ALERTS.map(a => (
              <li key={a.id} className="flex items-start gap-2 rounded-md border border-border/60 bg-panel-2/50 p-2.5">
                <StatusDot level={a.level === "critical" ? "danger" : a.level === "warning" ? "warn" : "info"} />
                <div className="min-w-0">
                  <div className="text-xs font-mono text-muted-foreground">{a.time} • {a.source}</div>
                  <div className="text-sm truncate">{a.title}</div>
                </div>
              </li>
            ))}
          </ul>
        </GlassCard>

        <GlassCard className="col-span-12 lg:col-span-4 p-5">
          <div className="text-sm font-semibold mb-3">Weather & Wind</div>
          <div className="flex items-center gap-6">
            <div className="relative h-32 w-32">
              <div className="absolute inset-0 rounded-full border border-border" />
              <div className="absolute inset-2 rounded-full border border-border/60" />
              <div className="absolute inset-4 rounded-full border border-border/40" />
              {["N","E","S","W"].map((d, i) => (
                <div key={d} className="absolute text-[10px] font-mono text-muted-foreground"
                  style={{ top: i===0?"2px":i===2?"auto":"50%", bottom: i===2?"2px":"auto", left: i===3?"2px":i===1?"auto":"50%", right: i===1?"2px":"auto", transform: "translate(-50%,-50%)" }}>
                  {d}
                </div>
              ))}
              <div className="absolute left-1/2 top-1/2 h-16 w-1 origin-bottom -translate-x-1/2 -translate-y-full rounded-full bg-gradient-to-t from-primary to-transparent"
                style={{ transform: `translate(-50%,-100%) rotate(${KPI.wind.deg}deg)`, transformOrigin: "bottom center" }} />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="font-mono text-lg font-bold text-primary">{KPI.wind.speed}</div>
                  <div className="text-[9px] uppercase tracking-widest text-muted-foreground">km/h {KPI.wind.dir}</div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div><div className="text-xs text-muted-foreground">Temp</div><div className="font-mono">{KPI.weather.temp}°C</div></div>
              <div><div className="text-xs text-muted-foreground">Humidity</div><div className="font-mono">{KPI.weather.humidity}%</div></div>
              <div><div className="text-xs text-muted-foreground">Pressure</div><div className="font-mono">{KPI.weather.pressure} hPa</div></div>
              <div><div className="text-xs text-muted-foreground">Condition</div><div className="font-mono">{KPI.weather.cond}</div></div>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="col-span-12 lg:col-span-4 p-5">
          <div className="text-sm font-semibold mb-3">AI Recommendations</div>
          <ul className="space-y-2 text-sm">
            {[
              "Open Ventilation Unit B to disperse plume",
              "Evacuate 3 workers via Exit B (ETA 92s)",
              "Suspend hot-work permit HW-88 until clear",
              "Isolate valve V-14 upstream of T-101",
              "Dispatch fire team to Tank Farm A perimeter",
            ].map((r, i) => (
              <li key={i} className="flex items-start gap-2 rounded-md border border-primary/25 bg-primary/5 p-2.5">
                <span className="font-mono text-[10px] text-primary">A{i+1}</span>
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </GlassCard>

        <GlassCard className="col-span-12 lg:col-span-4 p-5">
          <div className="text-sm font-semibold mb-3">Personnel Distribution</div>
          <div className="relative aspect-[4/3] w-full rounded-lg border border-border/60 grid-bg overflow-hidden">
            {workers.slice(0, 30).map(w => (
              <span key={w.id}
                className={`absolute h-1.5 w-1.5 rounded-full ${
                  w.status === "sos" ? "bg-danger animate-blink" :
                  w.status === "danger" ? "bg-danger" :
                  w.status === "warning" ? "bg-warn" : "bg-safe"
                }`}
                style={{ left: `${w.x}%`, top: `${w.y}%`, boxShadow: "0 0 8px currentColor" }}
              />
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

function KpiCard({ label, value, suffix, tone, spark }: { label: string; value: number; suffix?: string; tone: "safe"|"warn"|"danger"|"info"; spark: readonly number[] }) {
  const color = tone === "safe" ? "var(--color-safe)" : tone === "warn" ? "var(--color-warn)" : tone === "danger" ? "var(--color-danger)" : "var(--color-info)";
  return (
    <motion.div whileHover={{ y: -2 }} className="glass rounded-xl p-4 relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-[2px]" style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }} />
      <div className="flex items-start justify-between">
        <div>
          <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{label}</div>
          <div className="mt-1 flex items-baseline gap-1">
            <span className="text-2xl font-bold font-mono" style={{ color }}>{value}</span>
            {suffix && <span className="text-xs text-muted-foreground">{suffix}</span>}
          </div>
        </div>
      </div>
      <div className="h-8 mt-2">
        <ResponsiveContainer>
          <LineChart data={spark.map((v, i) => ({ i, v }))}>
            <Line type="monotone" dataKey="v" stroke={color} strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}

/* ---------------- 2. Digital Twin ---------------- */
function DigitalTwin() {
  const workers = useLiveWorkers();
  const [selected, setSelected] = useState<string | null>("T-101");
  const m = MACHINES.find(x => x.id === selected);
  return (
    <div className="space-y-4">
      <SectionHeader title="Industrial Digital Twin" subtitle="Live plant layout • workers, hazards and machinery" />
      <div className="grid grid-cols-12 gap-4">
        <GlassCard className="col-span-12 lg:col-span-9 p-3">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-border/60 bg-panel-2/40 grid-bg scanline">
            {/* Pipelines */}
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 60" preserveAspectRatio="none">
              <path d="M22 22 H45 M53 22 H58 M70 24 V45 H40 M28 32 V55 H14" stroke="var(--color-primary)" strokeOpacity="0.4" strokeWidth="0.4" fill="none" strokeDasharray="1 0.6" />
            </svg>
            {/* Machines */}
            {MACHINES.map(mm => (
              <button key={mm.id} onClick={() => setSelected(mm.id)}
                className={`absolute rounded-md border text-[10px] font-mono transition-all ${
                  selected === mm.id ? "border-primary glow-primary" : "border-border/70"
                } ${mm.status === "critical" ? "bg-danger/20" : mm.status === "warn" ? "bg-warn/15" : "bg-panel/70"}`}
                style={{ left: `${mm.x}%`, top: `${mm.y}%`, width: `${mm.w}%`, height: `${mm.h}%` }}>
                <div className="p-1.5 text-left">
                  <div className="font-bold text-[10px]">{mm.id}</div>
                  <div className="text-[9px] text-muted-foreground truncate">{mm.kind}</div>
                </div>
                <StatusIndicator status={mm.status} />
              </button>
            ))}
            {/* Hazard zones */}
            {HAZARD_ZONES.map(h => (
              <div key={h.id} className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                style={{ left: `${h.x}%`, top: `${h.y}%`, width: `${h.r * 2}%`, aspectRatio: "1/1" }}>
                <div className="absolute inset-0 rounded-full bg-danger/20 border border-danger/40 animate-pulse-ring" />
                <div className="absolute inset-0 rounded-full bg-danger/10 border border-danger/60" />
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[10px] font-mono text-danger whitespace-nowrap">{h.label}</div>
              </div>
            ))}
            {/* Workers */}
            {workers.map(w => (
              <div key={w.id} className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${w.x}%`, top: `${w.y}%` }}>
                <div className={`h-2 w-2 rounded-full ${
                  w.status === "sos" ? "bg-danger" : w.status === "danger" ? "bg-danger" : w.status === "warning" ? "bg-warn" : "bg-safe"
                } ${w.status !== "safe" ? "animate-blink" : ""}`} style={{ boxShadow: "0 0 6px currentColor" }} />
              </div>
            ))}
            {/* Compass */}
            <div className="absolute bottom-3 right-3 h-16 w-16 rounded-full border border-border/60 bg-background/60 flex items-center justify-center">
              <div className="absolute left-1/2 top-2 -translate-x-1/2 text-[9px] font-mono text-primary">N</div>
              <div className="animate-sweep h-14 w-14 rounded-full" style={{ background: "conic-gradient(from 0deg, var(--color-primary) 0deg, transparent 60deg)" }} />
            </div>
            <div className="absolute top-3 left-3 rounded-md bg-background/70 border border-border px-2 py-1 text-[10px] font-mono text-muted-foreground">
              LAT 40.71 • LON -74.00 • ZOOM 1:1200
            </div>
          </div>
        </GlassCard>

        <GlassCard className="col-span-12 lg:col-span-3 p-4">
          {m ? (
            <>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-muted-foreground font-mono">{m.id}</div>
                  <div className="text-base font-semibold">{m.name}</div>
                </div>
                <StatusIndicator status={m.status} big />
              </div>
              <div className="mt-4 space-y-3">
                <Metric label="Temperature" value={`${m.temperature}°C`} percent={Math.min(100, m.temperature / 3)} tone="warn" />
                <Metric label="Pressure" value={`${m.pressure} bar`} percent={m.pressure * 10} tone="info" />
                <Metric label="Gas Level" value={`${m.gas}% LEL`} percent={m.gas} tone={m.gas > 40 ? "danger" : "safe"} />
                <Metric label="Health Score" value={`${m.health}/100`} percent={m.health} tone={m.health > 70 ? "safe" : m.health > 50 ? "warn" : "danger"} />
              </div>
              <div className="mt-4 rounded-md border border-border/60 bg-panel-2/40 p-2 text-xs">
                <div className="text-muted-foreground">Last maintenance</div>
                <div className="font-mono">{m.lastService}</div>
              </div>
              <div className="mt-3 text-xs text-muted-foreground">Maintenance history: 12 events • 3 near-misses</div>
            </>
          ) : <div className="text-sm text-muted-foreground">Select a machine.</div>}
        </GlassCard>
      </div>
    </div>
  );
}
function StatusIndicator({ status, big = false }: { status: "ok"|"warn"|"critical"; big?: boolean }) {
  const cls = status === "critical" ? "bg-danger" : status === "warn" ? "bg-warn" : "bg-safe";
  const size = big ? "h-3 w-3" : "h-1.5 w-1.5";
  return <span className={`absolute ${big ? "static inline-block" : "top-1 right-1"} ${size} rounded-full ${cls} ${status !== "ok" ? "animate-blink" : ""}`} />;
}
function Metric({ label, value, percent, tone }: { label: string; value: string; percent: number; tone: "safe"|"warn"|"danger"|"info" }) {
  const color = tone === "safe" ? "var(--color-safe)" : tone === "warn" ? "var(--color-warn)" : tone === "danger" ? "var(--color-danger)" : "var(--color-info)";
  return (
    <div>
      <div className="flex justify-between text-xs"><span className="text-muted-foreground">{label}</span><span className="font-mono" style={{ color }}>{value}</span></div>
      <div className="mt-1 h-1.5 rounded-full bg-panel-2 overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${Math.min(100, percent)}%`, background: color, boxShadow: `0 0 8px ${color}` }} />
      </div>
    </div>
  );
}

/* ---------------- 3. Personnel ---------------- */
function Personnel() {
  const workers = useLiveWorkers();
  const [q, setQ] = useState("");
  const [zone, setZone] = useState<string>("all");
  const zones = Array.from(new Set(workers.map(w => w.zone)));
  const filtered = workers.filter(w =>
    (zone === "all" || w.zone === zone) &&
    (w.name.toLowerCase().includes(q.toLowerCase()) || w.id.toLowerCase().includes(q.toLowerCase()))
  );
  return (
    <div className="space-y-4">
      <SectionHeader title="Personnel Localization Engine" subtitle="Live worker tracking, wearables and roll-call" />
      <div className="grid grid-cols-12 gap-4">
        <GlassCard className="col-span-12 lg:col-span-8 p-3">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-border/60 bg-panel-2/40 grid-bg">
            {/* Heatmap blobs */}
            {[[25,30,140,"var(--color-danger)"],[62,55,120,"var(--color-warn)"],[45,20,100,"var(--color-info)"]].map((b, i) => (
              <div key={i} className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl"
                style={{ left: `${b[0]}%`, top: `${b[1]}%`, width: `${b[2]}px`, height: `${b[2]}px`, background: b[3] as string, opacity: 0.35 }} />
            ))}
            {workers.map(w => (
              <div key={w.id} className="absolute -translate-x-1/2 -translate-y-1/2 group"
                style={{ left: `${w.x}%`, top: `${w.y}%` }}>
                <div className={`h-2.5 w-2.5 rounded-full ring-2 ring-background ${
                  w.status === "sos" ? "bg-danger animate-blink" :
                  w.status === "danger" ? "bg-danger" :
                  w.status === "warning" ? "bg-warn" : "bg-safe"
                }`} style={{ boxShadow: "0 0 8px currentColor" }} />
                <div className="absolute left-3 top-0 hidden group-hover:block rounded bg-background/90 border border-border px-1.5 py-0.5 text-[10px] font-mono whitespace-nowrap">
                  {w.id} · {w.zone}
                </div>
              </div>
            ))}
            <div className="absolute top-3 left-3 text-[10px] font-mono text-muted-foreground bg-background/70 rounded border border-border px-2 py-1">HEATMAP · WORKER DENSITY</div>
          </div>
        </GlassCard>

        <GlassCard className="col-span-12 lg:col-span-4 p-4">
          <div className="flex gap-2">
            <Input placeholder="Search worker or ID…" value={q} onChange={e => setQ(e.target.value)} className="bg-panel-2/60 border-border" />
            <select value={zone} onChange={e => setZone(e.target.value)} className="rounded-md bg-panel-2/60 border border-border text-xs px-2">
              <option value="all">All zones</option>
              {zones.map(z => <option key={z} value={z}>{z}</option>)}
            </select>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Automatic roll-call</span>
            <Badge className="bg-safe/15 border border-safe/40 text-safe">{filtered.length} present</Badge>
          </div>
          <ScrollArea className="mt-2 h-[360px] pr-2">
            <ul className="space-y-2">
              {filtered.map(w => <WorkerRow key={w.id} w={w} />)}
            </ul>
          </ScrollArea>
        </GlassCard>
      </div>
    </div>
  );
}
function WorkerRow({ w }: { w: any }) {
  const color = w.status === "safe" ? "safe" : w.status === "warning" ? "warn" : "danger";
  return (
    <li className="flex items-center gap-3 rounded-md border border-border/60 bg-panel-2/40 p-2.5">
      <div className="relative h-9 w-9 rounded-md bg-gradient-to-br from-primary/30 to-destructive/20 flex items-center justify-center font-mono text-xs">
        {w.avatar}
        <span className={`absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-${color} ring-2 ring-background`} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <div className="text-sm font-semibold truncate">{w.name}</div>
          <span className="text-[10px] font-mono text-muted-foreground">{w.id}</span>
        </div>
        <div className="text-xs text-muted-foreground truncate">{w.role} • {w.department}</div>
        <div className="text-[10px] font-mono text-muted-foreground truncate">{w.zone} · {w.task}</div>
      </div>
      <div className="text-right">
        <div className={`text-[10px] font-mono uppercase text-${color}`}>{w.status}</div>
        <div className="text-[10px] text-muted-foreground">{w.wearable}</div>
        <div className="text-[10px] text-muted-foreground">{w.lastUpdate}</div>
      </div>
    </li>
  );
}

/* ---------------- 4. Evacuation ---------------- */
function Evacuation() {
  const workers = useLiveWorkers();
  return (
    <div className="space-y-4">
      <SectionHeader title="Intelligent Evacuation" subtitle="Safest routes computed avoiding fire, gas, blocked exits, congestion" right={
        <Badge className="bg-danger/20 border border-danger/40 text-danger animate-blink">EVACUATION ARMED</Badge>
      } />
      <div className="grid grid-cols-12 gap-4">
        <GlassCard className="col-span-12 lg:col-span-8 p-3">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-border/60 bg-panel-2/40 grid-bg">
            {/* Exits */}
            {[{ x: 92, y: 10, l: "EXIT A" }, { x: 92, y: 90, l: "EXIT B" }, { x: 5, y: 90, l: "EXIT C" }].map(e => (
              <div key={e.l} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${e.x}%`, top: `${e.y}%` }}>
                <div className="rounded-md bg-safe/20 border border-safe/60 px-2 py-1 text-[10px] font-mono text-safe">{e.l}</div>
              </div>
            ))}
            {/* Hazard */}
            <div className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-danger/20 border border-danger/60 animate-pulse-ring"
              style={{ left: "22%", top: "28%", width: "22%", aspectRatio: "1/1" }} />
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 60" preserveAspectRatio="none">
              <path d="M18 20 Q40 12 60 20 T92 54" stroke="var(--color-safe)" strokeWidth="0.6" fill="none" strokeDasharray="1.5 1" />
              <path d="M35 30 Q55 40 92 8" stroke="var(--color-primary)" strokeWidth="0.6" fill="none" strokeDasharray="1.5 1" />
            </svg>
            {workers.slice(0,20).map(w => (
              <div key={w.id} className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${w.x}%`, top: `${w.y}%` }}>
                <div className={`h-2 w-2 rounded-full ${w.status !== "safe" ? "bg-danger animate-blink ring-2 ring-danger/40" : "bg-safe"}`} style={{ boxShadow: "0 0 8px currentColor" }} />
              </div>
            ))}
          </div>
        </GlassCard>

        <div className="col-span-12 lg:col-span-4 space-y-4">
          <GlassCard className="p-4">
            <div className="text-sm font-semibold mb-3">Supervisor Board</div>
            {[
              { l: "Workers Safe", v: 34, t: "safe" },
              { l: "Evacuating", v: 5, t: "warn" },
              { l: "Trapped", v: 3, t: "danger" },
              { l: "ETA to All-Clear", v: "3m 42s", t: "info" },
            ].map(x => (
              <div key={x.l as string} className="flex items-center justify-between border-b border-border/40 py-2 last:border-none">
                <span className="text-xs text-muted-foreground">{x.l as string}</span>
                <span className={`font-mono font-bold text-${x.t}`}>{x.v as any}</span>
              </div>
            ))}
          </GlassCard>
          <GlassCard className="p-4">
            <div className="text-sm font-semibold mb-2">Worker Mobile View</div>
            <div className="rounded-2xl border-4 border-border/60 bg-black p-3">
              <div className="rounded-xl bg-gradient-to-b from-panel to-background p-4 text-center">
                <div className="text-xs uppercase tracking-widest text-danger animate-blink">EVACUATE</div>
                <div className="mt-2 text-2xl font-bold">Proceed to</div>
                <div className="text-3xl font-black text-primary">EXIT B</div>
                <div className="mt-2 text-xs text-muted-foreground font-mono">Distance 84m • ETA 62s</div>
                <div className="mt-3 h-1.5 rounded-full bg-panel-2 overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: "42%" }} />
                </div>
                <Button size="sm" className="mt-3 w-full bg-danger hover:bg-danger/90">SOS</Button>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 5. Risk Engine ---------------- */
function RiskEngine() {
  const scenarios = [
    { label: "Explosion", risk: 62, conf: 91, tone: "danger" },
    { label: "Gas Leak", risk: 84, conf: 96, tone: "danger" },
    { label: "Fire", risk: 41, conf: 84, tone: "warn" },
    { label: "Equipment Failure", risk: 58, conf: 88, tone: "warn" },
    { label: "Structural Collapse", risk: 18, conf: 72, tone: "info" },
  ] as const;
  return (
    <div className="space-y-4">
      <SectionHeader title="Compound Risk Intelligence" subtitle="Fusion of IoT, SCADA, CCTV, wearables, weather, permits" />
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {scenarios.map(s => (
          <GlassCard key={s.label} className="p-4 relative overflow-hidden">
            <div className="text-xs uppercase tracking-widest text-muted-foreground">{s.label}</div>
            <div className="my-2 h-28">
              <ResponsiveContainer>
                <RadialBarChart innerRadius="70%" outerRadius="100%" data={[{ v: s.risk }]} startAngle={90} endAngle={-270}>
                  <PolarAngleAxis type="number" domain={[0,100]} tick={false} />
                  <RadialBar dataKey="v" cornerRadius={10} fill={`var(--color-${s.tone})`} background={{ fill: "var(--color-panel-2)" }} />
                </RadialBarChart>
              </ResponsiveContainer>
              <div className="-mt-24 flex flex-col items-center justify-center h-24">
                <div className="text-2xl font-bold font-mono" style={{ color: `var(--color-${s.tone})` }}>{s.risk}%</div>
                <div className="text-[10px] text-muted-foreground font-mono">conf {s.conf}%</div>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
      <GlassCard className="p-5">
        <div className="text-sm font-semibold mb-3">Top Contributing Factors</div>
        <ul className="space-y-2">
          {AI_FACTORS.map(f => (
            <li key={f.name}>
              <div className="flex justify-between text-xs"><span>{f.name}</span><span className="font-mono text-primary">{Math.round(f.weight*100)}%</span></div>
              <div className="mt-1 h-1.5 rounded-full bg-panel-2 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-primary to-destructive" style={{ width: `${f.weight*100*3}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </GlassCard>
    </div>
  );
}

/* ---------------- 6. Computer Vision ---------------- */
function ComputerVision() {
  return (
    <div className="space-y-4">
      <SectionHeader title="Computer Vision" subtitle="On-edge detection of PPE, smoke, fire, unsafe posture" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {CV_FEEDS.map(f => (
          <GlassCard key={f.id} className="p-3">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Camera className="h-4 w-4 text-primary" />
                <div className="text-sm font-semibold">{f.name}</div>
                <span className="text-[10px] font-mono text-muted-foreground">{f.id}</span>
              </div>
              <Badge className="bg-danger/15 border border-danger/40 text-danger">● REC</Badge>
            </div>
            <div className="relative aspect-video w-full rounded-md border border-border/60 overflow-hidden bg-gradient-to-br from-black to-panel-2 scanline">
              <div className="absolute inset-0 grid-bg opacity-40" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,oklch(0.4_0.02_250)_0%,transparent_60%)]" />
              {f.detections.map((d, i) => {
                const color = d.level === "danger" ? "var(--color-danger)" : d.level === "warn" ? "var(--color-warn)" : "var(--color-safe)";
                return (
                  <div key={i} className="absolute" style={{ left: `${d.x}%`, top: `${d.y}%`, width: `${d.w}%`, height: `${d.h}%`, border: `1.5px solid ${color}`, boxShadow: `0 0 12px ${color}` }}>
                    <div className="absolute -top-5 left-0 px-1.5 py-0.5 text-[10px] font-mono rounded" style={{ background: color, color: "var(--color-background)" }}>
                      {d.label} {Math.round(d.conf*100)}%
                    </div>
                  </div>
                );
              })}
              <div className="absolute bottom-1 left-2 text-[10px] font-mono text-primary/70">CH {f.id} • 1080p • 30fps</div>
              <div className="absolute top-1 right-2 text-[10px] font-mono text-danger animate-blink">● LIVE</div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

/* ---------------- 7. Wearables ---------------- */
function Wearables() {
  const workers = useLiveWorkers().slice(0, 12);
  return (
    <div className="space-y-4">
      <SectionHeader title="Smart Wearables" subtitle="Vitals, exposure and fall detection across the fleet" />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {workers.map(w => {
          const abn = w.heartRate > 110 || w.spo2 < 94 || w.bodyTemp > 37.8 || w.stress > 70 || w.fallDetected;
          return (
            <GlassCard key={w.id} className={`p-4 ${abn ? "glow-danger" : ""}`}>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-md bg-gradient-to-br from-primary/30 to-destructive/20 flex items-center justify-center font-mono text-sm">{w.avatar}</div>
                <div>
                  <div className="text-sm font-semibold">{w.name}</div>
                  <div className="text-[10px] font-mono text-muted-foreground">{w.id} · {w.zone}</div>
                </div>
                {w.fallDetected && <Badge className="ml-auto bg-danger text-danger-foreground animate-blink">FALL</Badge>}
                {w.status === "sos" && <Badge className="ml-auto bg-danger text-danger-foreground animate-blink">SOS</Badge>}
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                <Vital label="HR" v={`${w.heartRate}`} u="bpm" bad={w.heartRate > 110} />
                <Vital label="SpO₂" v={`${w.spo2}`} u="%" bad={w.spo2 < 94} />
                <Vital label="Temp" v={`${w.bodyTemp.toFixed(1)}`} u="°C" bad={w.bodyTemp > 37.8} />
                <Vital label="Stress" v={`${w.stress}`} u="" bad={w.stress > 70} />
                <Vital label="Gas" v={`${w.gasExposure}`} u="ppm" bad={w.gasExposure > 25} />
                <Vital label="Noise" v={`${w.noise}`} u="dB" bad={w.noise > 90} />
              </div>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
}
function Vital({ label, v, u, bad }: { label: string; v: string; u: string; bad?: boolean }) {
  return (
    <div className={`rounded-md border p-2 ${bad ? "border-danger/50 bg-danger/10" : "border-border/60 bg-panel-2/40"}`}>
      <div className="text-[10px] text-muted-foreground">{label}</div>
      <div className={`font-mono text-sm ${bad ? "text-danger" : ""}`}>{v}<span className="text-[10px] text-muted-foreground ml-0.5">{u}</span></div>
    </div>
  );
}

/* ---------------- 8. Copilot ---------------- */
function Copilot() {
  const [msgs, setMsgs] = useState<{ role: "assistant"|"user"; text: string }[]>(COPILOT_SEED as any);
  const [input, setInput] = useState("");
  function send(q?: string) {
    const query = (q ?? input).trim();
    if (!query) return;
    setMsgs(m => [...m, { role: "user", text: query }]);
    setInput("");
    setTimeout(() => {
      setMsgs(m => [...m, { role: "assistant", text: mockAnswer(query) }]);
    }, 500);
  }
  const suggestions = ["Can maintenance begin?", "What PPE is required in Tank Farm A?", "Show previous incidents", "What caused today's alert?", "What should supervisor do?"];
  return (
    <div className="space-y-4">
      <SectionHeader title="AI Safety Copilot" subtitle="Ask about permits, procedures, risk, incidents" />
      <div className="grid grid-cols-12 gap-4">
        <GlassCard className="col-span-12 lg:col-span-9 p-4 flex flex-col h-[560px]">
          <ScrollArea className="flex-1 pr-2">
            <div className="space-y-3">
              {msgs.map((m, i) => (
                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] rounded-lg px-3 py-2 text-sm whitespace-pre-wrap ${
                    m.role === "user" ? "bg-primary text-primary-foreground" : "bg-panel-2/60 border border-border/60"
                  }`}>
                    {m.role === "assistant" && <div className="text-[10px] font-mono uppercase tracking-widest text-primary mb-1">Sentinel Copilot</div>}
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
          <div className="mt-3 flex flex-wrap gap-2">
            {suggestions.map(s => (
              <button key={s} onClick={() => send(s)} className="rounded-full border border-border/60 bg-panel-2/40 px-3 py-1 text-xs hover:border-primary/50 hover:text-primary">{s}</button>
            ))}
          </div>
          <div className="mt-3 flex gap-2">
            <Input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key==="Enter" && send()} placeholder="Ask Sentinel Copilot…" className="bg-panel-2/60 border-border" />
            <Button onClick={() => send()} className="bg-primary text-primary-foreground">Send</Button>
          </div>
        </GlassCard>

        <GlassCard className="col-span-12 lg:col-span-3 p-4">
          <div className="text-sm font-semibold mb-2">Grounding</div>
          <ul className="text-xs space-y-2">
            <li className="rounded border border-border/60 p-2"><span className="text-primary font-mono">SOP-14</span> Confined space entry</li>
            <li className="rounded border border-border/60 p-2"><span className="text-primary font-mono">PERMIT-88</span> Hot work — suspended</li>
            <li className="rounded border border-border/60 p-2"><span className="text-primary font-mono">INC-2024-118</span> Similar past incident</li>
            <li className="rounded border border-border/60 p-2"><span className="text-primary font-mono">SENSOR</span> GAS-T101 live</li>
          </ul>
        </GlassCard>
      </div>
    </div>
  );
}
function mockAnswer(q: string): string {
  const s = q.toLowerCase();
  if (s.includes("maintenance")) return "No. Maintenance CANNOT begin in Tank Farm A.\n\nReasoning: Combustible gas at T-101 is 68% LEL and wind is pushing the plume NE.\nRecommendation: Wait for LEL < 10% and permit reauthorization by Supervisor.\nRelevant SOP: SOP-14 §3.2 — Hot Work Suspension.";
  if (s.includes("ppe")) return "Required PPE for Tank Farm A right now:\n• SCBA breathing apparatus (mandatory — gas > 25% LEL)\n• Level A hazmat suit\n• Anti-static footwear\n• Gas detector wearable\nReason: Elevated gas + wind spread + hot ambient.";
  if (s.includes("previous") || s.includes("incidents")) return "Last 30 days: 4 near-misses in Tank Farm A, 1 recordable incident (INC-2024-118 — valve leak, no injury). Root cause: gasket fatigue on V-14.";
  if (s.includes("cause")) return "Alert AL-2201 triggered by GAS-T101 crossing 40% LEL for 45s.\nContributing factors: overdue maintenance on P-204 (17%), NE wind vector (21%), hot-work permit active (13%).\nConfidence 92%.";
  if (s.includes("supervisor")) return "Supervisor actions (priority):\n1. Confirm evacuation of 3 workers via Exit B (ETA 92s)\n2. Open Ventilation Unit B — reduces risk 91% → 18%\n3. Suspend PERMIT-88\n4. Isolate valve V-14 upstream of T-101\n5. Notify fire team on channel 7";
  return "Analyzing… I combined live SCADA, wearables and CCTV. Risk factors identified. Ask about permits, PPE, incidents or supervisor actions for grounded reasoning.";
}

/* ---------------- 9. Explainable AI ---------------- */
function ExplainableAI() {
  return (
    <div className="space-y-4">
      <SectionHeader title="Explainable AI" subtitle="Every prediction backed by reason, evidence and confidence" />
      <div className="grid grid-cols-12 gap-4">
        <GlassCard className="col-span-12 lg:col-span-7 p-5">
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Prediction</div>
          <div className="text-lg font-semibold">Gas leak escalation likely within 8 minutes</div>
          <div className="mt-1 flex items-center gap-3 text-xs">
            <Badge className="bg-danger/15 border border-danger/40 text-danger">Risk 84%</Badge>
            <Badge className="bg-primary/15 border border-primary/40 text-primary">Confidence 96%</Badge>
          </div>

          <div className="mt-5">
            <div className="text-sm font-semibold mb-2">Sensor Contribution</div>
            <div className="h-56">
              <ResponsiveContainer>
                <BarChart data={AI_FACTORS} layout="vertical" margin={{ left: 40 }}>
                  <CartesianGrid stroke="var(--color-grid-line)" horizontal={false} />
                  <XAxis type="number" stroke="var(--color-muted-foreground)" fontSize={11} />
                  <YAxis type="category" dataKey="name" stroke="var(--color-muted-foreground)" fontSize={11} width={200} />
                  <Tooltip contentStyle={{ background: "var(--color-panel)", border: "1px solid var(--color-border)" }} />
                  <Bar dataKey="weight" radius={[0,6,6,0]}>
                    {AI_FACTORS.map((_, i) => <Cell key={i} fill={i===0?"var(--color-danger)":i<3?"var(--color-primary)":"var(--color-info)"} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="col-span-12 lg:col-span-5 p-5">
          <div className="text-sm font-semibold mb-2">Evidence Timeline</div>
          <ol className="relative border-l border-border/60 ml-2 space-y-3">
            {INCIDENT_TIMELINE.map((t, i) => (
              <li key={i} className="ml-4">
                <div className={`absolute -left-1.5 h-3 w-3 rounded-full bg-${t.kind}`} />
                <div className="text-[10px] font-mono text-muted-foreground">{t.t}</div>
                <div className="text-sm">{t.label}</div>
              </li>
            ))}
          </ol>
        </GlassCard>
      </div>
    </div>
  );
}

/* ---------------- 10. Predictive Timeline ---------------- */
function PredictiveTimeline() {
  return (
    <div className="space-y-4">
      <SectionHeader title="Predictive Hazard Timeline" subtitle="Forecasted evolution of risk, temperature and gas concentration" />
      <GlassCard className="p-5">
        <div className="h-72">
          <ResponsiveContainer>
            <LineChart data={RISK_FORECAST}>
              <CartesianGrid stroke="var(--color-grid-line)" strokeDasharray="3 3" />
              <XAxis dataKey="t" stroke="var(--color-muted-foreground)" />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip contentStyle={{ background: "var(--color-panel)", border: "1px solid var(--color-border)" }} />
              <Legend />
              <Line type="monotone" dataKey="risk" stroke="var(--color-primary)" strokeWidth={2.5} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="temp" stroke="var(--color-warn)" strokeWidth={2} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="gas" stroke="var(--color-danger)" strokeWidth={2} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[["Now","62%","stable"],["+5 min","74%","rising"],["+10 min","83%","critical"],["+30 min","78%","peaking"]].map(([t,v,s]) => (
          <GlassCard key={t} className="p-4">
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{t}</div>
            <div className="text-2xl font-bold font-mono text-primary">{v}</div>
            <div className="text-xs text-muted-foreground">{s}</div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

/* ---------------- 11. Counterfactual ---------------- */
function Counterfactual() {
  const [vent, setVent] = useState([40]);
  const [maint, setMaint] = useState([50]);
  const [alloc, setAlloc] = useState([30]);
  const [wind, setWind] = useState([18]);
  const [shutdown, setShutdown] = useState(false);
  const baseline = 91;
  const risk = Math.max(6, Math.round(baseline - vent[0]*0.7 - maint[0]*0.2 - alloc[0]*0.1 - (shutdown ? 25 : 0) + (wind[0]-18)*0.6));
  const casualtiesAvoided = Math.max(0, Math.round((baseline - risk) / 10));
  const evacTime = Math.max(20, 180 - vent[0] - (shutdown ? 30 : 0));
  const production = Math.max(0, 100 - maint[0]*0.3 - (shutdown ? 60 : 0) - alloc[0]*0.1);
  return (
    <div className="space-y-4">
      <SectionHeader title="Counterfactual Simulation" subtitle="What-if levers — AI recalculates in real time" />
      <div className="grid grid-cols-12 gap-4">
        <GlassCard className="col-span-12 lg:col-span-5 p-5 space-y-5">
          <Lever label="Ventilation Unit B" value={vent[0]} set={setVent} unit="%" />
          <Lever label="Maintenance Intensity" value={maint[0]} set={setMaint} unit="%" />
          <Lever label="Worker Reallocation" value={alloc[0]} set={setAlloc} unit="%" />
          <Lever label="Wind Speed" value={wind[0]} set={setWind} unit="km/h" max={60} />
          <div className="flex items-center justify-between rounded-md border border-border/60 bg-panel-2/40 p-3">
            <div>
              <div className="text-sm">Emergency Machine Shutdown</div>
              <div className="text-xs text-muted-foreground">Stops T-101 and P-204</div>
            </div>
            <Switch checked={shutdown} onCheckedChange={setShutdown} />
          </div>
        </GlassCard>

        <GlassCard className="col-span-12 lg:col-span-7 p-5">
          <div className="grid grid-cols-2 gap-4">
            <ResultTile label="Risk after change" value={`${risk}%`} tone={risk > 60 ? "danger" : risk > 30 ? "warn" : "safe"} sub={`baseline ${baseline}%`} />
            <ResultTile label="Casualties avoided" value={`${casualtiesAvoided}`} tone="safe" sub="modeled expectation" />
            <ResultTile label="Evacuation time" value={`${Math.floor(evacTime/60)}m ${evacTime%60}s`} tone="info" sub="all workers" />
            <ResultTile label="Production impact" value={`${Math.round(production)}%`} tone="warn" sub="of baseline output" />
          </div>
          <div className="mt-4 rounded-md border border-primary/30 bg-primary/5 p-3 text-sm">
            <span className="font-semibold text-primary">AI insight: </span>
            Opening Ventilation Unit B is the highest-leverage single action — projected risk drop of 34 points.
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
function Lever({ label, value, set, unit, max = 100 }: { label: string; value: number; set: (v: number[]) => void; unit: string; max?: number }) {
  return (
    <div>
      <div className="flex justify-between text-xs mb-1"><span>{label}</span><span className="font-mono text-primary">{value}{unit}</span></div>
      <Slider value={[value]} onValueChange={set} max={max} step={1} />
    </div>
  );
}
function ResultTile({ label, value, tone, sub }: { label: string; value: string; tone: "safe"|"warn"|"danger"|"info"; sub: string }) {
  return (
    <div className="rounded-lg border border-border/60 bg-panel-2/40 p-4">
      <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className="text-3xl font-bold font-mono" style={{ color: `var(--color-${tone})` }}>{value}</div>
      <div className="text-xs text-muted-foreground">{sub}</div>
    </div>
  );
}

/* ---------------- 12. Emergency ---------------- */
function Emergency() {
  return (
    <div className="space-y-4">
      <SectionHeader title="Emergency Response" subtitle="Automated alerts, contacts and evacuation checklist" />
      <div className="grid grid-cols-12 gap-4">
        <GlassCard className="col-span-12 lg:col-span-5 p-5">
          <div className="text-sm font-semibold mb-3">Notification Channels</div>
          <div className="space-y-2">
            {[
              { c: "SMS", n: 42, s: "delivered" },
              { c: "Email", n: 15, s: "delivered" },
              { c: "Push", n: 42, s: "delivered" },
              { c: "PA System", n: 1, s: "broadcasting" },
              { c: "Siren", n: 1, s: "active" },
            ].map(x => (
              <div key={x.c} className="flex items-center justify-between rounded-md border border-border/60 bg-panel-2/40 p-2.5">
                <div className="flex items-center gap-2 text-sm"><Activity className="h-4 w-4 text-primary" />{x.c}</div>
                <div className="flex items-center gap-2 text-xs"><span className="font-mono">{x.n}</span><Badge className="bg-safe/15 border border-safe/40 text-safe">{x.s}</Badge></div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="col-span-12 lg:col-span-4 p-5">
          <div className="text-sm font-semibold mb-3">Emergency Contacts</div>
          {[
            { r: "Fire Team", n: "Alpha-3", t: "auto-paged 09:42:14" },
            { r: "Medical Team", n: "Med-2", t: "en route ETA 4m" },
            { r: "Police", n: "Precinct 14", t: "notified" },
            { r: "Plant Director", n: "M. Ivanov", t: "acknowledged" },
          ].map(c => (
            <div key={c.r} className="flex items-center gap-3 border-b border-border/40 py-2 last:border-none">
              <div className="h-8 w-8 rounded-md bg-danger/15 border border-danger/40 flex items-center justify-center"><Siren className="h-4 w-4 text-danger" /></div>
              <div><div className="text-sm">{c.r} · <span className="text-muted-foreground">{c.n}</span></div><div className="text-[10px] font-mono text-primary">{c.t}</div></div>
            </div>
          ))}
        </GlassCard>

        <GlassCard className="col-span-12 lg:col-span-3 p-5">
          <div className="text-sm font-semibold mb-3">Evacuation Checklist</div>
          <ul className="space-y-2 text-sm">
            {["Confirm roll-call","Isolate valve V-14","Open Vent Unit B","Cut power to P-204","Barrier tape 50m perimeter","All-clear signal"].map((s, i) => (
              <li key={s} className="flex items-center gap-2"><input type="checkbox" defaultChecked={i<3} className="accent-primary" /> {s}</li>
            ))}
          </ul>
        </GlassCard>
      </div>
    </div>
  );
}

/* ---------------- 13. Reconstruction ---------------- */
function Reconstruction() {
  const [t, setT] = useState([50]);
  const idx = Math.min(INCIDENT_TIMELINE.length - 1, Math.floor((t[0] / 100) * (INCIDENT_TIMELINE.length - 1)));
  const step = INCIDENT_TIMELINE[idx]!;
  return (
    <div className="space-y-4">
      <SectionHeader title="Incident Reconstruction" subtitle="Synchronized replay of CCTV, sensors and worker movement" />
      <div className="grid grid-cols-12 gap-4">
        <GlassCard className="col-span-12 lg:col-span-8 p-3">
          <div className="relative aspect-video w-full rounded-lg border border-border/60 bg-gradient-to-br from-black to-panel-2 scanline">
            <div className="absolute inset-0 grid-bg opacity-30" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-[10px] font-mono text-primary">REPLAY · {step.t}</div>
                <div className="mt-1 text-lg font-semibold">{step.label}</div>
              </div>
            </div>
            <div className="absolute top-2 left-2 text-[10px] font-mono text-danger animate-blink">● REPLAY</div>
            <div className="absolute bottom-2 right-2 text-[10px] font-mono text-muted-foreground">CAM-01 · SENSOR GAS-T101 · WK-1007</div>
          </div>
          <div className="mt-3 flex items-center gap-3">
            <span className="text-xs font-mono text-muted-foreground w-14">{INCIDENT_TIMELINE[0]!.t}</span>
            <Slider value={t} onValueChange={setT} max={100} step={1} className="flex-1" />
            <span className="text-xs font-mono text-muted-foreground w-14 text-right">{INCIDENT_TIMELINE.at(-1)!.t}</span>
          </div>
        </GlassCard>

        <GlassCard className="col-span-12 lg:col-span-4 p-5">
          <div className="text-sm font-semibold mb-3">Event Log</div>
          <ol className="relative border-l border-border/60 ml-2 space-y-3">
            {INCIDENT_TIMELINE.map((e, i) => (
              <li key={i} className={`ml-4 ${i===idx?"opacity-100":"opacity-60"}`}>
                <div className={`absolute -left-1.5 h-3 w-3 rounded-full bg-${e.kind}`} />
                <div className="text-[10px] font-mono text-muted-foreground">{e.t}</div>
                <div className="text-sm">{e.label}</div>
              </li>
            ))}
          </ol>
        </GlassCard>
      </div>
    </div>
  );
}

/* ---------------- 14. Compliance ---------------- */
function Compliance() {
  return (
    <div className="space-y-4">
      <SectionHeader title="Safety Compliance" subtitle="Permits, PPE, certifications and SOP adherence" />
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {COMPLIANCE.map(c => (
          <GlassCard key={c.label} className="p-4">
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{c.label}</div>
            <div className="mt-1 text-3xl font-bold font-mono" style={{ color: `var(--color-${c.level})` }}>{c.value}{c.label.includes("score") ? "%" : ""}</div>
            <Progress value={c.label.includes("score") ? c.value : Math.min(100, c.value * 10)} className="mt-3" />
          </GlassCard>
        ))}
      </div>
      <GlassCard className="p-5">
        <div className="text-sm font-semibold mb-3">Open Violations</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            { id: "V-2201", t: "Missing gloves — WK-1018 · Loading Bay", lvl: "warn" },
            { id: "V-2202", t: "Hot-work permit conflict with gas alert · PERMIT-88", lvl: "danger" },
            { id: "V-2203", t: "Certification expired — Welder cert · WK-1029", lvl: "warn" },
            { id: "V-2204", t: "SOP-14 §3.2 breach — entry during gas alert", lvl: "danger" },
          ].map(v => (
            <div key={v.id} className="flex items-start gap-2 rounded-md border border-border/60 bg-panel-2/40 p-3">
              <StatusDot level={v.lvl as any} />
              <div><div className="text-xs font-mono text-muted-foreground">{v.id}</div><div className="text-sm">{v.t}</div></div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}

/* ---------------- 15. Analytics ---------------- */
function Analytics() {
  const exposure = [
    { z: "T. Farm A", e: 82 }, { z: "T. Farm B", e: 34 }, { z: "Comp. Bay", e: 58 },
    { z: "Loading", e: 41 }, { z: "Turbine", e: 27 }, { z: "Utilities", e: 19 },
  ];
  const eqHealth = MACHINES.map(m => ({ id: m.id, health: m.health }));
  return (
    <div className="space-y-4">
      <SectionHeader title="Analytics" subtitle="Weekly performance, exposure and equipment health" />
      <div className="grid grid-cols-12 gap-4">
        <GlassCard className="col-span-12 lg:col-span-6 p-4">
          <div className="text-sm font-semibold mb-2">Weekly Incidents & Near-Misses</div>
          <div className="h-64"><ResponsiveContainer>
            <BarChart data={WEEKLY_INCIDENTS}>
              <CartesianGrid stroke="var(--color-grid-line)" strokeDasharray="3 3" />
              <XAxis dataKey="d" stroke="var(--color-muted-foreground)" />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip contentStyle={{ background: "var(--color-panel)", border: "1px solid var(--color-border)" }} />
              <Legend />
              <Bar dataKey="nearMiss" fill="var(--color-warn)" radius={[4,4,0,0]} />
              <Bar dataKey="incidents" fill="var(--color-danger)" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer></div>
        </GlassCard>
        <GlassCard className="col-span-12 lg:col-span-6 p-4">
          <div className="text-sm font-semibold mb-2">Equipment Health Score</div>
          <div className="h-64"><ResponsiveContainer>
            <BarChart data={eqHealth}>
              <CartesianGrid stroke="var(--color-grid-line)" strokeDasharray="3 3" />
              <XAxis dataKey="id" stroke="var(--color-muted-foreground)" fontSize={11} />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip contentStyle={{ background: "var(--color-panel)", border: "1px solid var(--color-border)" }} />
              <Bar dataKey="health" radius={[4,4,0,0]}>
                {eqHealth.map((e, i) => <Cell key={i} fill={e.health > 75 ? "var(--color-safe)" : e.health > 55 ? "var(--color-warn)" : "var(--color-danger)"} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer></div>
        </GlassCard>
        <GlassCard className="col-span-12 lg:col-span-6 p-4">
          <div className="text-sm font-semibold mb-2">Risk Trend (60 min)</div>
          <div className="h-56"><ResponsiveContainer>
            <AreaChart data={RISK_FORECAST}>
              <defs><linearGradient id="rt" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.6}/><stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0}/></linearGradient></defs>
              <CartesianGrid stroke="var(--color-grid-line)" strokeDasharray="3 3" />
              <XAxis dataKey="t" stroke="var(--color-muted-foreground)" />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip contentStyle={{ background: "var(--color-panel)", border: "1px solid var(--color-border)" }} />
              <Area type="monotone" dataKey="risk" stroke="var(--color-primary)" fill="url(#rt)" strokeWidth={2.5} />
            </AreaChart>
          </ResponsiveContainer></div>
        </GlassCard>
        <GlassCard className="col-span-12 lg:col-span-6 p-4">
          <div className="text-sm font-semibold mb-2">Worker Exposure by Zone</div>
          <div className="h-56"><ResponsiveContainer>
            <BarChart data={exposure} layout="vertical" margin={{ left: 40 }}>
              <CartesianGrid stroke="var(--color-grid-line)" horizontal={false} />
              <XAxis type="number" stroke="var(--color-muted-foreground)" />
              <YAxis type="category" dataKey="z" stroke="var(--color-muted-foreground)" fontSize={11} width={90} />
              <Tooltip contentStyle={{ background: "var(--color-panel)", border: "1px solid var(--color-border)" }} />
              <Bar dataKey="e" radius={[0,6,6,0]}>
                {exposure.map((x, i) => <Cell key={i} fill={x.e > 70 ? "var(--color-danger)" : x.e > 40 ? "var(--color-warn)" : "var(--color-info)"} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer></div>
        </GlassCard>
        <GlassCard className="col-span-12 p-4">
          <div className="text-sm font-semibold mb-2">Department Comparison</div>
          <div className="h-56"><ResponsiveContainer>
            <BarChart data={DEPT_COMPARE}>
              <CartesianGrid stroke="var(--color-grid-line)" strokeDasharray="3 3" />
              <XAxis dataKey="dept" stroke="var(--color-muted-foreground)" fontSize={11} />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip contentStyle={{ background: "var(--color-panel)", border: "1px solid var(--color-border)" }} />
              <Legend />
              <Bar dataKey="score" fill="var(--color-safe)" radius={[4,4,0,0]} />
              <Bar dataKey="incidents" fill="var(--color-danger)" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer></div>
        </GlassCard>
      </div>
    </div>
  );
}
