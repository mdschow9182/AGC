import express from "express";
import cors from "cors";
import morgan from "morgan";

import { env } from "./config/env.js";

import dashboardRoutes from "./routes/dashboard.routes.js";
import sensorRoutes from "./routes/sensor.routes.js";
import equipmentRoutes from "./routes/equipment.routes.js";
import authRoutes from "./routes/auth.routes.js";
import resourceRoutes from "./routes/resource.routes.js";
import reportRoutes from "./routes/report.routes.js";
import telemetryRoutes from "./routes/telemetry.routes.js";
import alertRoutes from "./routes/alert.routes.js";
import userRoutes from "./routes/user.routes.js";

const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:8080",
      "http://localhost:8081",
      "http://localhost:8082",
      "http://localhost:8083", // <-- Add this
      "http://localhost:5173",
    ],
    credentials: true,
  })
);

app.use(express.json());
app.use(morgan("dev"));

app.get("/health", (req, res) => {
  res.json({
    success: true,
    status: "ok",
    service: "AGC backend",
    port: 4000,
    timestamp: new Date().toISOString(),
  });
});

app.use("/api", dashboardRoutes);
app.use("/api", sensorRoutes);
app.use("/api", equipmentRoutes);   // ✅ Equipment API
app.use("/auth", authRoutes);
app.use("/api/resources", resourceRoutes);
app.use("/reports", reportRoutes);
app.use("/api/telemetry", telemetryRoutes);
app.use("/api/alerts", alertRoutes);
app.use("/api/users", userRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    error: err.message || "Internal server error.",
  });
});

app.use((req, res) => {
  res.status(404).json({
    error: "Route not found.",
  });
});

export default app;