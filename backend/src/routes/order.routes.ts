import { Router } from 'express';
import * as orderController from '@controllers/order.controller.js';
import { authMiddleware } from '@middleware/auth.js';

const router = Router();

router.post('/', authMiddleware, orderController.createOrder);
router.get('/user', authMiddleware, orderController.getUserOrders);
router.get('/:id', authMiddleware, orderController.getOrder);
router.post('/payment', authMiddleware, orderController.createPayment);
router.post('/payment/confirm', authMiddleware, orderController.confirmPayment);

export default router;
