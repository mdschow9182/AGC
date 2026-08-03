import { Router } from 'express';
import { userController } from '../controllers/user.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { authorizeRoles } from '../middleware/auth.middleware.js';

const router = Router();

// All user routes require authentication
router.get('/profile', authenticate, userController.getProfile);
router.put('/profile', authenticate, userController.updateProfile);

// Admin only routes
router.get('/all', authenticate, authorizeRoles('super_admin', 'plant_manager'), userController.getAllUsers);
router.patch('/:userId/status', authenticate, authorizeRoles('super_admin', 'plant_manager'), userController.updateUserStatus);

export default router;
