// Mock data for Sentinel Industrial Safety OS
export type Worker = {
  id: string;
  name: string;
  role: string;
  department: string;
  task: string;
  zone: string;
  x: number; // 0-100 % on plant map
  y: number;
  vx: number;
  vy: number;
  status: "safe" | "warning" | "danger" | "sos";
  wearable: "online" | "low-battery" | "offline";
  heartRate: number;
  spo2: number;
  bodyTemp: number;
  stress: number;
  gasExposure: number;
  noise: number;
  fallDetected: boolean;
  emergencyContact: string;
  lastUpdate: string;
  avatar: string;
};

const FIRST = ["Aarav","Kai","Marta","Diego","Yuki","Sana","Noah","Priya","Leon","Amara","Ivan","Zara","Mateo","Chen","Rania","Owen","Hana","Bilal","Elena","Tomas"];
const LAST = ["Okafor","Nakamura","Silva","Ivanov","Kumar","Rossi","Alvarez","Kim","Novak","Haddad","Lopez","Petrov","Singh","Weiss","Costa"];
const ROLES = ["Field Technician","Maintenance Lead","Operator","Shift Supervisor","Welder","Electrician","Safety Officer","Contractor"];
const DEPTS = ["Refining","Utilities","Storage","Loading","Turbine Hall","Chemistry Lab"];
const TASKS = ["Valve inspection","Pump repair","Routine patrol","Sampling","Welding pipe joint","Panel diagnostics","Hot work permit","Confined-space entry"];
const ZONES = ["Tank Farm A","Tank Farm B","Compressor Bay","Loading Bay","Control Room","Turbine Hall","Utilities"];

function rand<T>(arr: T[], seed: number): T { return arr[seed % arr.length]!; }

export const WORKERS: Worker[] = Array.from({ length: 42 }).map((_, i) => {
  const first = rand(FIRST, i * 3 + 1);
  const last = rand(LAST, i * 7 + 3);
  const status: Worker["status"] =
    i === 4 ? "sos" : i === 7 || i === 12 ? "danger" : i % 9 === 0 ? "warning" : "safe";
  return {
    id: `WK-${(1000 + i).toString()}`,
    name: `${first} ${last}`,
    role: rand(ROLES, i + 2),
    department: rand(DEPTS, i + 1),
    task: rand(TASKS, i),
    zone: rand(ZONES, i),
    x: 8 + ((i * 17) % 84),
    y: 10 + ((i * 29) % 78),
    vx: (Math.sin(i) * 0.15),
    vy: (Math.cos(i) * 0.15),
    status,
    wearable: i % 11 === 0 ? "low-battery" : i % 17 === 0 ? "offline" : "online",
    heartRate: status === "sos" ? 148 : status === "danger" ? 118 : 68 + (i % 20),
    spo2: status === "sos" ? 88 : status === "danger" ? 92 : 96 + (i % 3),
    bodyTemp: status === "danger" ? 38.4 : 36.6 + ((i % 6) * 0.1),
    stress: status === "sos" ? 92 : status === "danger" ? 74 : 15 + (i % 40),
    gasExposure: status === "danger" ? 42 : (i % 15),
    noise: 72 + (i % 20),
    fallDetected: i === 7,
    emergencyContact: "+1 555-01" + (10 + i).toString().slice(-2),
    lastUpdate: `${(i % 59).toString().padStart(2, "0")}s ago`,
    avatar: `${first[0]}${last[0]}`,
  };
});

export const KPI = {
  plantSafetyScore: 78,
  overallRisk: 62,
  workersOnSite: WORKERS.length,
  workersInDanger: WORKERS.filter(w => w.status !== "safe").length,
  activeAlerts: 7,
  criticalEquipment: 3,
  incidentsToday: 2,
  aiRecommendations: 5,
  weather: { temp: 31, cond: "Clear", humidity: 62, pressure: 1012 },
  wind: { speed: 18, dir: "NE", deg: 45 },
};

export type Machine = {
  id: string;
  name: string;
  kind: "tank" | "pump" | "compressor" | "reactor" | "boiler" | "turbine";
  x: number; y: number; w: number; h: number;
  temperature: number;
  pressure: number;
  gas: number;
  health: number;
  lastService: string;
  status: "ok" | "warn" | "critical";
};

export const MACHINES: Machine[] = [
  { id: "T-101", name: "Storage Tank 101", kind: "tank", x: 8, y: 12, w: 14, h: 20, temperature: 52, pressure: 3.2, gas: 68, health: 42, lastService: "2026-05-14", status: "critical" },
  { id: "T-102", name: "Storage Tank 102", kind: "tank", x: 26, y: 12, w: 14, h: 20, temperature: 41, pressure: 2.8, gas: 12, health: 82, lastService: "2026-06-02", status: "ok" },
  { id: "P-204", name: "Booster Pump 204", kind: "pump", x: 45, y: 18, w: 8, h: 8, temperature: 78, pressure: 4.1, gas: 4, health: 65, lastService: "2026-04-22", status: "warn" },
  { id: "C-311", name: "Compressor 311", kind: "compressor", x: 58, y: 14, w: 12, h: 14, temperature: 88, pressure: 6.4, gas: 2, health: 74, lastService: "2026-06-18", status: "ok" },
  { id: "R-402", name: "Reactor 402", kind: "reactor", x: 76, y: 20, w: 14, h: 18, temperature: 214, pressure: 9.1, gas: 8, health: 88, lastService: "2026-06-25", status: "ok" },
  { id: "B-501", name: "Boiler 501", kind: "boiler", x: 14, y: 55, w: 14, h: 18, temperature: 176, pressure: 7.8, gas: 3, health: 71, lastService: "2026-05-30", status: "warn" },
  { id: "TB-601", name: "Turbine 601", kind: "turbine", x: 40, y: 58, w: 22, h: 16, temperature: 122, pressure: 5.2, gas: 1, health: 91, lastService: "2026-06-28", status: "ok" },
  { id: "T-701", name: "Loading Tank 701", kind: "tank", x: 70, y: 60, w: 14, h: 18, temperature: 34, pressure: 2.1, gas: 6, health: 79, lastService: "2026-06-10", status: "ok" },
];

export const HAZARD_ZONES = [
  { id: "H1", label: "Gas Leak — Tank T-101", x: 15, y: 22, r: 14, kind: "gas" as const, level: 91 },
  { id: "H2", label: "Thermal Anomaly — P-204", x: 49, y: 22, r: 7, kind: "heat" as const, level: 58 },
];

export const ALERTS = [
  { id: "AL-2201", time: "09:42:11", level: "critical", title: "Combustible gas exceeds LEL 40%", source: "GAS-T101", zone: "Tank Farm A" },
  { id: "AL-2202", time: "09:43:02", level: "warning", title: "Worker heart rate elevated", source: "WK-1004", zone: "Tank Farm A" },
  { id: "AL-2203", time: "09:44:19", level: "critical", title: "Wind vector pushing plume toward Loading Bay", source: "MET-01", zone: "Loading Bay" },
  { id: "AL-2204", time: "09:44:55", level: "warning", title: "Pump P-204 vibration above threshold", source: "VIB-204", zone: "Compressor Bay" },
  { id: "AL-2205", time: "09:45:20", level: "info", title: "Hot-work permit conflict with active gas alert", source: "PERMIT-88", zone: "Tank Farm A" },
];

export const INCIDENT_TIMELINE = [
  { t: "09:42", label: "Gas leak detected at T-101", kind: "danger" },
  { t: "09:43", label: "AI raises compound risk to 71%", kind: "warn" },
  { t: "09:44", label: "Worker WK-1007 entered zone", kind: "warn" },
  { t: "09:45", label: "Maintenance permit auto-suspended", kind: "info" },
  { t: "09:47", label: "Temperature spike on P-204", kind: "danger" },
  { t: "09:48", label: "Evacuation route pushed to 3 devices", kind: "info" },
  { t: "09:49", label: "Ventilation Unit B opened by AI", kind: "info" },
  { t: "09:50", label: "Risk reduced to 18% — explosion avoided", kind: "safe" },
];

export const RISK_FORECAST = [
  { t: "Now", risk: 62, temp: 52, gas: 68 },
  { t: "+5m", risk: 74, temp: 58, gas: 74 },
  { t: "+10m", risk: 83, temp: 63, gas: 79 },
  { t: "+15m", risk: 88, temp: 66, gas: 82 },
  { t: "+20m", risk: 91, temp: 68, gas: 84 },
  { t: "+30m", risk: 78, temp: 60, gas: 70 },
  { t: "+45m", risk: 42, temp: 48, gas: 44 },
  { t: "+60m", risk: 22, temp: 40, gas: 22 },
];

export const WEEKLY_INCIDENTS = [
  { d: "Mon", incidents: 3, nearMiss: 6 },
  { d: "Tue", incidents: 1, nearMiss: 8 },
  { d: "Wed", incidents: 4, nearMiss: 5 },
  { d: "Thu", incidents: 2, nearMiss: 11 },
  { d: "Fri", incidents: 5, nearMiss: 7 },
  { d: "Sat", incidents: 0, nearMiss: 4 },
  { d: "Sun", incidents: 2, nearMiss: 9 },
];

export const DEPT_COMPARE = DEPTS.map((d, i) => ({
  dept: d, score: 60 + ((i * 13) % 35), incidents: (i * 3) % 6,
}));

export const CV_FEEDS = [
  { id: "CAM-01", name: "Tank Farm A — North", detections: [
    { label: "Missing Helmet", conf: 0.94, x: 22, y: 44, w: 14, h: 22, level: "danger" as const },
    { label: "Smoke", conf: 0.81, x: 60, y: 20, w: 30, h: 26, level: "danger" as const },
  ]},
  { id: "CAM-04", name: "Loading Bay East", detections: [
    { label: "PPE OK", conf: 0.98, x: 40, y: 40, w: 18, h: 30, level: "safe" as const },
  ]},
  { id: "CAM-07", name: "Turbine Hall", detections: [
    { label: "Unsafe posture", conf: 0.72, x: 30, y: 46, w: 22, h: 30, level: "warn" as const },
    { label: "Blocked exit", conf: 0.88, x: 66, y: 60, w: 26, h: 24, level: "warn" as const },
  ]},
  { id: "CAM-09", name: "Compressor Bay", detections: [
    { label: "Restricted entry", conf: 0.90, x: 44, y: 38, w: 20, h: 34, level: "danger" as const },
  ]},
];

export const AI_FACTORS = [
  { name: "Gas concentration (T-101)", weight: 0.34 },
  { name: "Wind vector NE 18 km/h", weight: 0.21 },
  { name: "Maintenance overdue P-204", weight: 0.17 },
  { name: "Hot-work permit active", weight: 0.13 },
  { name: "Worker density near source", weight: 0.09 },
  { name: "Ambient temperature 31°C", weight: 0.06 },
];

export const COMPLIANCE = [
  { label: "Permit conflicts", value: 2, level: "danger" as const },
  { label: "Missing PPE events (24h)", value: 5, level: "warn" as const },
  { label: "Expired certifications", value: 3, level: "warn" as const },
  { label: "Unsafe maintenance", value: 1, level: "danger" as const },
  { label: "SOP violations (7d)", value: 8, level: "warn" as const },
  { label: "Compliance score", value: 84, level: "safe" as const },
];

export const COPILOT_SEED = [
  { role: "assistant" as const, text: "Sentinel Copilot online. Ask me about permits, PPE, incidents or live risk." },
];
