import Stripe from 'stripe';
import { config } from '@config/index.js';
import { IPayment } from '@interfaces/index.js';
import { CommonUtils } from '@utils/common.js';

export class PaymentService {
  private stripe: Stripe;

  constructor() {
    this.stripe = new Stripe(config.stripe.secretKey, {
      apiVersion: '2023-10-16',
    });
  }

  async createPaymentIntent(
    amount: number,
    currency: string = 'usd',
    metadata?: Record<string, string>,
  ): Promise<Stripe.PaymentIntent> {
    return this.stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Convert to cents
      currency,
      metadata,
    });
  }

  async confirmPayment(paymentIntentId: string): Promise<Stripe.PaymentIntent> {
    return this.stripe.paymentIntents.retrieve(paymentIntentId);
  }

  async refundPayment(paymentIntentId: string): Promise<Stripe.Refund> {
    return this.stripe.refunds.create({
      payment_intent: paymentIntentId,
    });
  }

  async getPaymentStatus(paymentIntentId: string): Promise<string> {
    const intent = await this.stripe.paymentIntents.retrieve(paymentIntentId);
    return intent.status;
  }

  createPaymentRecord(
    orderId: string,
    amount: number,
    stripePaymentIntentId: string,
  ): IPayment {
    return {
      id: CommonUtils.generateId(),
      orderId,
      amount,
      currency: 'usd',
      status: 'pending',
      method: 'stripe',
      stripePaymentIntentId,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }
}
