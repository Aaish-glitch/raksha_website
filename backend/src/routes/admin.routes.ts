import { Router } from 'express';
import * as adminController from '@controllers/admin.controller.js';
import { authMiddleware, adminMiddleware } from '@middleware/auth.js';

const router = Router();

router.get('/dashboard', authMiddleware, adminMiddleware, adminController.getAdminDashboard);
router.get('/analytics', authMiddleware, adminMiddleware, adminController.getAnalytics);
router.post('/inventory', authMiddleware, adminMiddleware, adminController.manageInventory);
router.get('/users', authMiddleware, adminMiddleware, adminController.getUserManagement);

export default router;
