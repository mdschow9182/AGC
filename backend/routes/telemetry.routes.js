import { Router } from 'express';
import { telemetryController } from '../controllers/telemetry.controller.js';

const router = Router();

// Current telemetry data
router.get('/current', telemetryController.getCurrentTelemetry);

// Sensor history
router.get('/history/:sensor', telemetryController.getSensorHistory);
router.get('/history', telemetryController.getAllSensorsHistory);

// Equipment health
router.get('/equipment', telemetryController.getEquipmentHealth);

// Plant status
router.get('/plant', telemetryController.getPlantStatus);

// Alerts
router.get('/alerts', telemetryController.getAlerts);

// Thresholds
router.get('/thresholds', telemetryController.getThresholds);

// KPIs
router.get('/kpi', telemetryController.getKPIs);

export default router;