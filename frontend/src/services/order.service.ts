import { apiService } from './api.service';
import { IOrder, IApiResponse } from 'types/index';

export class OrderService {
  async createOrder(orderData: Partial<IOrder>) {
    const response = await apiService.post<IApiResponse<IOrder>>('/orders', orderData);
    return response.data;
  }

  async getOrder(id: string) {
    const response = await apiService.get<IApiResponse<IOrder>>(`/orders/${id}`);
    return response.data;
  }

  async getUserOrders() {
    const response = await apiService.get<IApiResponse<IOrder[]>>('/orders/user');
    return response.data;
  }

  async createPayment(orderId: string, amount: number) {
    const response = await apiService.post<
      IApiResponse<{ clientSecret: string; payment: any }>
    >('/orders/payment', { orderId, amount });
    return response.data;
  }

  async confirmPayment(paymentIntentId: string, orderId: string) {
    const response = await apiService.post<IApiResponse<{ status: string }>>(
      '/orders/payment/confirm',
      { paymentIntentId, orderId },
    );
    return response.data;
  }
}

export const orderService = new OrderService();
