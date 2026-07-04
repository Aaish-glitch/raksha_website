import { config } from '../config/index.js';

export interface IInventoryReservationResult {
  success: boolean;
  data?: {
    product_id: string;
    order_id?: string;
    reserved_quantity?: number;
    status?: string;
    quantity?: number;
    available?: number;
    reserved?: number;
    [key: string]: any;
  };
  error?: string;
}

export class InventoryService {
  constructor(private readonly baseUrl: string = config.python.serviceUrl) {}

  async reserveInventoryForOrder(
    productId: string,
    quantity: number,
    orderId: string,
  ): Promise<IInventoryReservationResult> {
    try {
      const response = await fetch(
        `${this.baseUrl}/api/v1/inventory/${encodeURIComponent(productId)}/reserve`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ quantity, order_id: orderId }),
        },
      );

      return (await response.json()) as IInventoryReservationResult;
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Inventory service unavailable',
      };
    }
  }

  async getInventory(productId: string): Promise<IInventoryReservationResult> {
    try {
      const response = await fetch(
        `${this.baseUrl}/api/v1/inventory/${encodeURIComponent(productId)}`,
      );

      return (await response.json()) as IInventoryReservationResult;
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Inventory service unavailable',
      };
    }
  }
}
