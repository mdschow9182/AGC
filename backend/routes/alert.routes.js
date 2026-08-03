import { Router } from 'express';
import { alertController } from '../controllers/alert.controller.js';

const router = Router();

// Get all alerts with filtering
router.get('/', alertController.getAlerts);

// Get alert statistics
router.get('/stats', alertController.getAlertStats);

// Sync alerts from telemetry
router.post('/sync', alertController.syncAlerts);

// Get single alert
router.get('/:id', alertController.getAlertById);

// Create new alert
router.post('/', alertController.createAlert);

// Acknowledge alert
router.patch('/:id/acknowledge', alertController.acknowledgeAlert);

// Resolve alert
router.patch('/:id/resolve', alertController.resolveAlert);

// Update alert
router.patch('/:id', alertController.updateAlert);

// Delete alert
router.delete('/:id', alertController.deleteAlert);

export default router;