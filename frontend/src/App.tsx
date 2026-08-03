import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import OperatorDashboard from "./pages/OperatorDashboard";
import ViewerDashboard from "./pages/ViewerDashboard";
import Landing from "./pages/Landing";

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Architecture from "./pages/Architecture";
import SensorsPage from "./pages/SensorsPage";
import EquipmentPage from "./pages/EquipmentPage";
import AlertsPage from "./pages/AlertsPage";
import MaintenancePage from "./pages/MaintenancePage";
import AnalyticsPage from "./pages/AnalyticsPage";
import AIPage from "./pages/AIPage";
import FeedstockPage from "./pages/FeedstockPage";
import PurificationPage from "./pages/PurificationPage";
import DigestatePage from "./pages/DigestatePage";
import ReportsPage from "./pages/ReportsPage";
import ProfilePage from "./pages/ProfilePage";
import NotFound from "./pages/NotFound";
import Unauthorized from "./pages/Unauthorized";
import { ProtectedRoute, getDashboardPathForRole } from "./components/ProtectedRoute";
import { AuthProvider } from "./contexts/AuthContext";

const queryClient = new QueryClient();

const App = () => {
  const role = typeof window !== "undefined" ? localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user") || "{}").role : null : null;
  const dashboardPath = getDashboardPathForRole(role);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />

          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />

              <Route
                path="/admin"
                element={
                  <ProtectedRoute allowedRoles={["super_admin", "plant_manager", "admin"]}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/operator"
                element={
                  <ProtectedRoute allowedRoles={["super_admin", "plant_manager", "admin", "operator"]}>
                    <OperatorDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/viewer"
                element={
                  <ProtectedRoute allowedRoles={["super_admin", "plant_manager", "admin", "operator", "viewer"]}>
                    <ViewerDashboard />
                  </ProtectedRoute>
                }
              />

              <Route path="/architecture" element={<ProtectedRoute><Architecture /></ProtectedRoute>} />
              <Route path="/sensors" element={<ProtectedRoute><SensorsPage /></ProtectedRoute>} />
              <Route path="/equipment" element={<ProtectedRoute><EquipmentPage /></ProtectedRoute>} />
              <Route path="/alerts" element={<ProtectedRoute><AlertsPage /></ProtectedRoute>} />
              <Route path="/maintenance" element={<ProtectedRoute><MaintenancePage /></ProtectedRoute>} />
              <Route path="/analytics" element={<ProtectedRoute><AnalyticsPage /></ProtectedRoute>} />
              <Route path="/ai" element={<ProtectedRoute><AIPage /></ProtectedRoute>} />
              <Route path="/feedstock" element={<ProtectedRoute><FeedstockPage /></ProtectedRoute>} />
              <Route path="/purification" element={<ProtectedRoute><PurificationPage /></ProtectedRoute>} />
              <Route path="/digestate" element={<ProtectedRoute><DigestatePage /></ProtectedRoute>} />
              <Route path="/reports" element={<ProtectedRoute><ReportsPage /></ProtectedRoute>} />
              <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />

              <Route path="/unauthorized" element={<Unauthorized />} />
              <Route path="/dashboard" element={<Navigate to={dashboardPath || "/login"} replace />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
};

export default App;