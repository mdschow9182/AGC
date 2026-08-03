import { Router } from 'express';
import { dashboardController } from '../controllers/dashboard.controller.js';

const router = Router();

router.get('/', dashboardController.health);
router.get('/health', dashboardController.health);
router.get('/plants', dashboardController.listPlants);
router.get('/sensors', dashboardController.listSensors);
router.get('/alerts', dashboardController.listAlerts);

export default router;
