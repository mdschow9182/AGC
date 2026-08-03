import { Router } from 'express';
import { resourceController } from '../controllers/resource.controller.js';
import { authenticate, authorizeRoles } from '../middleware/auth.middleware.js';

const router = Router();

router.get('/', authenticate, resourceController.list);
router.get('/:id', authenticate, resourceController.get);
router.post('/', authenticate, authorizeRoles('Admin', 'Operator'), resourceController.create);
router.put('/:id', authenticate, authorizeRoles('Admin', 'Operator'), resourceController.update);
router.delete('/:id', authenticate, authorizeRoles('Admin'), resourceController.remove);

export default router;
