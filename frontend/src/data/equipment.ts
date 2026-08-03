export interface Equipment {
  id: number;
  name: string;
  status: "Running" | "Stopped" | "Maintenance" | "Fault";
  health: number;
  temperature: number;
  voltage: number;
  current: number;
  power: number;
  runtime: string;
  lastUpdated: string;
  efficiency: number;
  runningHours: string;
  lastMaintenance: string;
  nextMaintenance: string;
}

export const equipmentData: Equipment[] = [
  {
    id: 1,
    name: "Feed Pump",
    status: "Running",
    health: 95,
    temperature: 34,
    voltage: 230,
    current: 1.8,
    power: 414,
    runtime: "120 hrs",
    lastUpdated: "21:05:09",
    efficiency: 94,
    runningHours: "1,240 hrs",
    lastMaintenance: "2026-07-18",
    nextMaintenance: "2026-08-15",
  },
  {
    id: 2,
    name: "Mixer",
    status: "Running",
    health: 93,
    temperature: 38,
    voltage: 230,
    current: 3.2,
    power: 736,
    runtime: "210 hrs",
    lastUpdated: "21:05:08",
    efficiency: 91,
    runningHours: "2,180 hrs",
    lastMaintenance: "2026-07-22",
    nextMaintenance: "2026-08-20",
  },
  {
    id: 3,
    name: "Gas Blower",
    status: "Fault",
    health: 68,
    temperature: 44,
    voltage: 228,
    current: 4.9,
    power: 1120,
    runtime: "320 hrs",
    lastUpdated: "20:58:40",
    efficiency: 72,
    runningHours: "3,420 hrs",
    lastMaintenance: "2026-06-28",
    nextMaintenance: "2026-08-05",
  },
  {
    id: 4,
    name: "Scrubber",
    status: "Maintenance",
    health: 87,
    temperature: 31,
    voltage: 230,
    current: 2.0,
    power: 460,
    runtime: "180 hrs",
    lastUpdated: "21:05:05",
    efficiency: 89,
    runningHours: "1,980 hrs",
    lastMaintenance: "2026-07-10",
    nextMaintenance: "2026-08-10",
  },
  {
    id: 5,
    name: "Generator",
    status: "Running",
    health: 96,
    temperature: 40,
    voltage: 232,
    current: 5.1,
    power: 1180,
    runtime: "540 hrs",
    lastUpdated: "21:05:06",
    efficiency: 95,
    runningHours: "5,100 hrs",
    lastMaintenance: "2026-07-25",
    nextMaintenance: "2026-08-18",
  },
  {
    id: 6,
    name: "Water Pump",
    status: "Stopped",
    health: 78,
    temperature: 29,
    voltage: 0,
    current: 0,
    power: 0,
    runtime: "Stopped",
    lastUpdated: "20:58:40",
    efficiency: 74,
    runningHours: "920 hrs",
    lastMaintenance: "2026-06-20",
    nextMaintenance: "2026-08-12",
  },
  {
    id: 7,
    name: "Valves",
    status: "Running",
    health: 91,
    temperature: 33,
    voltage: 24,
    current: 0.6,
    power: 14,
    runtime: "95 hrs",
    lastUpdated: "21:05:04",
    efficiency: 93,
    runningHours: "760 hrs",
    lastMaintenance: "2026-07-30",
    nextMaintenance: "2026-08-14",
  },
];

export const equipmentActivity = [
  {
    id: 1,
    time: "20:45",
    equipment: "Mixer",
    event: "Started",
  },
  {
    id: 2,
    time: "20:32",
    equipment: "Gas Blower",
    event: "Fault",
  },
  {
    id: 3,
    time: "20:18",
    equipment: "Generator",
    event: "Running",
  },
  {
    id: 4,
    time: "20:05",
    equipment: "Feed Pump",
    event: "Started",
  },
];

export const equipmentSummary = {
  running: 5,
  offline: 2,
  maintenance: 1,
  health: 90,
};