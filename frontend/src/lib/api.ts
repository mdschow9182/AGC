const DEFAULT_API_BASE_URL = "http://localhost:4000";
export const API_BASE_URL = import.meta.env.VITE_API_URL || DEFAULT_API_BASE_URL;

export const buildApiUrl = (path: string, includeApiPrefix = true) => {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  return includeApiPrefix
    ? `${API_BASE_URL}/api${normalizedPath}`
    : `${API_BASE_URL}${normalizedPath}`;
};

export const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

/* ==========================================================
   Interfaces
========================================================== */

export interface DashboardCollection<T> {
  success: boolean;
  resource: string;
  count: number;
  data: T[];
}

export interface PlantItem {
  id: string;
  name: string;
  status: string;
  efficiency: number;
  production: number;
}

export interface SensorItem {
  id: string;
  name: string;
  value: number;
  unit: string;
  status: string;
}

export interface SensorHistoryPoint {
  time: string;
  temperature: number;
  humidity: number;
  fanStatus: string;
  status: string;
}

export interface AlertItem {
  id: string;
  severity: string;
  title: string;
  message: string;
  description?: string;
  level?: string;
  status?: string;
  type?: string;
  timestamp?: string;
  sensor?: string;
  equipment?: string;
  value?: number;
  unit?: string;
}

export interface TelemetryData {
  timestamp: string;
  sensors: {
    [key: string]: {
      value: number;
      unit: string;
      status: string;
      threshold?: {
        warning: number;
        critical: number;
      };
    };
  };
  equipment: {
    [key: string]: {
      health: number;
      temperature: number;
      vibration: number;
      runtime: number;
    };
  };
  plant: {
    uptime: number;
    status: string;
    lastMaintenance: string;
    nextMaintenance: string;
    productionToday: number;
    productionTarget: number;
  };
}

export interface TelemetrySensorHistoryPoint {
  timestamp: string;
  value: number;
  status: string;
}

/* ==========================================================
   Telemetry API
========================================================== */

export const fetchTelemetry = async (): Promise<TelemetryData> => {
  const response = await fetch(buildApiUrl("/telemetry/current"));

  if (!response.ok) {
    throw new Error("Failed to fetch telemetry data");
  }

  const result = await response.json();
  return result.data;
};

export const fetchTelemetrySensorHistory = async (sensor: string, points = 20): Promise<TelemetrySensorHistoryPoint[]> => {
  const response = await fetch(buildApiUrl(`/telemetry/history/${sensor}?points=${points}`));

  if (!response.ok) {
    throw new Error("Failed to fetch sensor history");
  }

  const result = await response.json();
  return result.data;
};

export const fetchAllSensorsHistory = async (points = 20): Promise<{ [key: string]: TelemetrySensorHistoryPoint[] }> => {
  const response = await fetch(buildApiUrl(`/telemetry/history?points=${points}`));

  if (!response.ok) {
    throw new Error("Failed to fetch sensors history");
  }

  const result = await response.json();
  return result.data;
};

export const fetchEquipmentHealth = async () => {
  const response = await fetch(buildApiUrl("/telemetry/equipment"));

  if (!response.ok) {
    throw new Error("Failed to fetch equipment health");
  }

  return response.json();
};

export const fetchPlantStatus = async () => {
  const response = await fetch(buildApiUrl("/telemetry/plant"));

  if (!response.ok) {
    throw new Error("Failed to fetch plant status");
  }

  const result = await response.json();
  return result.data;
};

export const fetchTelemetryAlerts = async () => {
  const response = await fetch(buildApiUrl("/telemetry/alerts"));

  if (!response.ok) {
    throw new Error("Failed to fetch telemetry alerts");
  }

  const result = await response.json();
  return result.data;
};

export const fetchThresholds = async () => {
  const response = await fetch(buildApiUrl("/telemetry/thresholds"));

  if (!response.ok) {
    throw new Error("Failed to fetch thresholds");
  }

  const result = await response.json();
  return result.data;
};

export const fetchKPIs = async () => {
  const response = await fetch(buildApiUrl("/telemetry/kpi"));

  if (!response.ok) {
    throw new Error("Failed to fetch KPIs");
  }

  const result = await response.json();
  return result.data;
};

/* ==========================================================
   Plants
========================================================== */

export const fetchPlants = async (): Promise<
  DashboardCollection<PlantItem>
> => {
  const response = await fetch(buildApiUrl("/plants"));

  if (!response.ok) {
    return {
      success: true,
      resource: "plants",
      count: 0,
      data: [],
    };
  }

  return response.json();
};

/* ==========================================================
   Latest Sensor Values (KPI Cards)
========================================================== */

export const fetchSensors = async (): Promise<
  DashboardCollection<SensorItem>
> => {
  try {
    const telemetry = await fetchTelemetry();
    
    const sensorData: SensorItem[] = Object.keys(telemetry.sensors).map(key => ({
      id: key,
      name: key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1'),
      value: telemetry.sensors[key].value,
      unit: telemetry.sensors[key].unit,
      status: telemetry.sensors[key].status
    }));

    return {
      success: true,
      resource: "sensors",
      count: sensorData.length,
      data: sensorData,
    };
  } catch (error) {
    // Fallback to old API
    const response = await fetch(buildApiUrl("/sensor"));

    if (!response.ok) {
      throw new Error("Failed to fetch sensor data");
    }

    const result = await response.json();

    const sensorData: SensorItem[] = [];

    if (result.data.length > 0) {
      const latest = result.data[0];

      sensorData.push(
        {
          id: "temp",
          name: "Temperature",
          value: latest.temperature,
          unit: "°C",
          status:
            latest.temperature > 45
              ? "critical"
              : latest.temperature > 40
              ? "warning"
              : "normal",
        },
        {
          id: "humidity",
          name: "Humidity",
          value: latest.humidity,
          unit: "%",
          status:
            latest.humidity > 85
              ? "critical"
              : latest.humidity > 70
              ? "warning"
              : "normal",
        },
        {
          id: "fan",
          name: "Fan Status",
          value: latest.fanStatus === "ON" ? 1 : 0,
          unit: latest.fanStatus,
          status:
            latest.fanStatus === "ON"
              ? "normal"
              : "warning",
        }
      );
    }

    return {
      success: true,
      resource: "sensors",
      count: sensorData.length,
      data: sensorData,
    };
  }
};

/* ==========================================================
   Sensor History (Charts)
========================================================== */

export const fetchSensorHistory = async (): Promise<
  SensorHistoryPoint[]
> => {
  const response = await fetch(buildApiUrl("/sensor"));

  if (!response.ok) {
    throw new Error("Failed to fetch sensor history");
  }

  const result = await response.json();

  return result.data
    .slice(0, 20)
    .reverse()
    .map((item: any) => ({
  time: new Date(item.timestamp).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }),
  temperature: item.temperature,
  humidity: item.humidity,
  fanStatus: item.fanStatus,
  status:
    item.temperature > 40
      ? "Critical"
      : item.temperature > 35
      ? "Warning"
      : "Normal",
}))
};

/* ==========================================================
   Alerts
========================================================== */

export const fetchAlerts = async (): Promise<
  DashboardCollection<AlertItem>
> => {
  try {
    const response = await fetch(buildApiUrl("/alerts"));

    if (!response.ok) {
      throw new Error("Failed to fetch alerts");
    }

    const result = await response.json();
    
    return {
      success: true,
      resource: "alerts",
      count: result.data.length,
      data: result.data,
    };
  } catch (error) {
    // Fallback to telemetry alerts
    try {
      const telemetryAlerts = await fetchTelemetryAlerts();
      
      return {
        success: true,
        resource: "alerts",
        count: telemetryAlerts.length,
        data: telemetryAlerts,
      };
    } catch (telemetryError) {
      return {
        success: true,
        resource: "alerts",
        count: 0,
        data: [],
      };
    }
  }
};

/* ==========================================================
   Dashboard Collections
========================================================== */

export const fetchDashboardCollection = async <T>(
  resource: "plants" | "sensors" | "alerts"
): Promise<DashboardCollection<T>> => {
  switch (resource) {
    case "plants":
      return (await fetchPlants()) as DashboardCollection<T>;

    case "sensors":
      return (await fetchSensors()) as DashboardCollection<T>;

    case "alerts":
      return (await fetchAlerts()) as DashboardCollection<T>;

    default:
      throw new Error("Invalid resource");
  }
};

/* ==========================================================
   Health Check
========================================================== */

export const fetchHealth = async () => {
  const response = await fetch(`${API_BASE_URL}/health`);

  if (!response.ok) {
    return {
      status: "offline",
    };
  }

  const result = await response.json();

  return {
    status: result.status === "ok" ? "online" : "offline",
  };
};