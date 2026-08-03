import { useEffect, useState } from "react";
import {
  fetchDashboardCollection,
  fetchHealth,
  type AlertItem,
  type PlantItem,
  type SensorItem,
} from "@/lib/api";

interface DashboardDataState {
  plants: PlantItem[];
  sensors: SensorItem[];
  alerts: AlertItem[];
  healthStatus: "connecting" | "online" | "degraded" | "offline";
  loading: boolean;
}

export function useDashboardData() {
  const [state, setState] = useState<DashboardDataState>({
    plants: [],
    sensors: [],
    alerts: [],
    healthStatus: "connecting",
    loading: true,
  });

  useEffect(() => {
    let isMounted = true;

    const loadDashboard = async () => {
      try {
        const [
          plantsResponse,
          sensorsResponse,
          alertsResponse,
          healthResponse,
        ] = await Promise.all([
          fetchDashboardCollection<PlantItem>("plants"),
          fetchDashboardCollection<SensorItem>("sensors"),
          fetchDashboardCollection<AlertItem>("alerts"),
          fetchHealth(),
        ]);

        if (!isMounted) return;

        setState({
          plants: plantsResponse.data,
          sensors: sensorsResponse.data,
          alerts: alertsResponse.data,
          healthStatus:
            healthResponse.status === "online"
              ? "online"
              : "degraded",
          loading: false,
        });
      } catch (error) {
        console.error("Failed to load dashboard:", error);

        if (!isMounted) return;

        setState((prev) => ({
          ...prev,
          healthStatus: "offline",
          loading: false,
        }));
      }
    };

    // Initial load
    loadDashboard();

    // Refresh every 5 seconds
    const interval = setInterval(loadDashboard, 5000);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  return state;
}