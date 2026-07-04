import { Request, Response } from 'express';
import { OrderService } from '@services/order.service.js';
import { PaymentService } from '@services/payment.service.js';
import { sendSuccess, sendError } from '@utils/response.js';
import { asyncHandler } from '@middleware/error.js';

const orderService = new OrderService();
const paymentService = new PaymentService();

export const createOrder = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      sendError(res, 401, 'Authentication required');
      return;
    }

    const { items, shippingAddress, totalAmount } = req.body;

    if (!items || !shippingAddress || !totalAmount) {
      sendError(res, 400, 'Missing required fields');
      return;
    }

    const order = await orderService.createOrder(req.user.id, {
      items,
      shippingAddress,
      totalAmount,
    });

    sendSuccess(res, 201, 'Order created successfully', order);
  },
);

export const getOrder = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      sendError(res, 401, 'Authentication required');
      return;
    }

    const { id } = req.params;
    const order = await orderService.getOrderById(id);

    if (!order) {
      sendError(res, 404, 'Order not found');
      return;
    }

    // Check if user owns this order
    if (order.userId !== req.user.id && req.user.role !== 'admin') {
      sendError(res, 403, 'Unauthorized');
      return;
    }

    sendSuccess(res, 200, 'Order retrieved successfully', order);
  },
);

export const getUserOrders = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      sendError(res, 401, 'Authentication required');
      return;
    }

    const orders = await orderService.getUserOrders(req.user.id);

    sendSuccess(res, 200, 'Orders retrieved successfully', orders);
  },
);

export const createPayment = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      sendError(res, 401, 'Authentication required');
      return;
    }

    const { orderId, amount } = req.body;

    if (!orderId || !amount) {
      sendError(res, 400, 'Missing required fields');
      return;
    }

    const paymentIntent = await paymentService.createPaymentIntent(amount, 'usd', {
      orderId,
      userId: req.user.id,
    });

    const payment = paymentService.createPaymentRecord(
      orderId,
      amount,
      paymentIntent.id,
    );

    sendSuccess(res, 201, 'Payment intent created', {
      payment,
      clientSecret: paymentIntent.client_secret,
    });
  },
);

export const confirmPayment = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      sendError(res, 401, 'Authentication required');
      return;
    }

    const { paymentIntentId, orderId } = req.body;

    if (!paymentIntentId || !orderId) {
      sendError(res, 400, 'Missing required fields');
      return;
    }

    const intent = await paymentService.confirmPayment(paymentIntentId);

    if (intent.status === 'succeeded') {
      // Update order status to processing
      await orderService.updateOrderStatus(orderId, 'processing');
    }

    sendSuccess(res, 200, 'Payment confirmed', {
      status: intent.status,
    });
  },
);
