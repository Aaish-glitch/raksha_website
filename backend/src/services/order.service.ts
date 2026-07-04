import { IOrder, IPayment } from '@interfaces/index.js';
import { CommonUtils } from '@utils/common.js';
import { CacheService, cacheKeys } from '@config/redis.js';
import { InventoryService } from './inventory.service.js';

export class OrderService {
  private cache: CacheService;
  private inventoryService: InventoryService;

  constructor() {
    this.cache = new CacheService();
    this.inventoryService = new InventoryService();
  }

  async createOrder(userId: string, orderData: Partial<IOrder>): Promise<IOrder> {
    const order: IOrder = {
      id: CommonUtils.generateId(),
      userId,
      items: orderData.items || [],
      status: 'pending',
      totalAmount: orderData.totalAmount || 0,
      shippingAddress: orderData.shippingAddress || {
        street: '',
        city: '',
        state: '',
        zipCode: '',
        country: '',
      },
      paymentMethod: orderData.paymentMethod || 'stripe',
      paymentStatus: 'pending',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Reserve inventory for each line item through the Python inventory service
    for (const item of orderData.items || []) {
      if (item.productId && item.quantity) {
        await this.inventoryService.reserveInventoryForOrder(
          item.productId,
          item.quantity,
          order.id,
        );
      }
    }

    // Persist order to Redis and add to user's order list
    await this.cache.set(cacheKeys.ORDER(order.id), order, 0);
    await this.cache.rpush(cacheKeys.USER_ORDERS(userId), order.id);

    return order;
  }

  async getOrderById(id: string): Promise<IOrder | null> {
    // Try cache first
    let order = await this.cache.get<IOrder>(cacheKeys.ORDER(id));

    if (!order) {
      // Get from database
      // order = await this.executeQuery('SELECT * FROM orders WHERE id = ?', [id])
      // if (order) {
      //   await this.cache.set(cacheKeys.ORDER(id), order, 3600)
      // }
    }

    return order || null;
  }

  async getUserOrders(userId: string): Promise<IOrder[]> {
    const ids = await this.cache.lrange<string>(cacheKeys.USER_ORDERS(userId), 0, -1);
    const orders: IOrder[] = [];

    for (const id of ids) {
      const o = await this.cache.get<IOrder>(cacheKeys.ORDER(id));
      if (o) orders.push(o);
    }

    return orders;
  }

  async updateOrderStatus(
    orderId: string,
    status: IOrder['status'],
  ): Promise<IOrder | null> {
    const order = await this.getOrderById(orderId);

    if (!order) {
      return null;
    }

    const updated = { ...order, status, updatedAt: new Date() };

    // Update in database
    // await this.executeQuery('UPDATE orders SET status = ? WHERE id = ?', [status, orderId])

    // Invalidate cache
    await this.cache.delete(cacheKeys.ORDER(orderId));
    await this.cache.delete(cacheKeys.USER_ORDERS(order.userId));

    return updated;
  }
}
