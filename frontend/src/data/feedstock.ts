export interface Feedstock {
  id: number;
  material: string;
  quantity: number;
  moisture: number;
  storage: number;
  feedRate: number;
  status: "Good" | "Low" | "Critical";
  lastUpdated: string;
}

export const feedstockData: Feedstock[] = [
  {
    id: 1,
    material: "Cow Dung",
    quantity: 850,
    moisture: 18,
    storage: 72,
    feedRate: 35,
    status: "Good",
    lastUpdated: "08:00 AM",
  },
  {
    id: 2,
    material: "Food Waste",
    quantity: 420,
    moisture: 20,
    storage: 55,
    feedRate: 22,
    status: "Good",
    lastUpdated: "09:30 AM",
  },
  {
    id: 3,
    material: "Poultry Waste",
    quantity: 300,
    moisture: 16,
    storage: 48,
    feedRate: 18,
    status: "Low",
    lastUpdated: "10:15 AM",
  },
  {
    id: 4,
    material: "Crop Residue",
    quantity: 150,
    moisture: 12,
    storage: 25,
    feedRate: 12,
    status: "Critical",
    lastUpdated: "11:00 AM",
  },
];

export const feedstockSummary = {
  todayFeed: 1720,
  storageLevel: 72,
  moisture: 18,
  feedRate: 35,
};

export const feedLogs = [
  {
    id: 1,
    time: "08:00",
    material: "Cow Dung",
    weight: "250 kg",
  },
  {
    id: 2,
    time: "09:20",
    material: "Food Waste",
    weight: "120 kg",
  },
  {
    id: 3,
    time: "10:15",
    material: "Poultry Waste",
    weight: "150 kg",
  },
  {
    id: 4,
    time: "11:05",
    material: "Crop Residue",
    weight: "180 kg",
  },
];

export const feedSchedule = [
  {
    id: 1,
    time: "08:00",
    task: "Morning Feeding",
  },
  {
    id: 2,
    time: "12:00",
    task: "Mixing",
  },
  {
    id: 3,
    time: "16:00",
    task: "Slurry Addition",
  },
  {
    id: 4,
    time: "20:00",
    task: "Final Feeding",
  },
];