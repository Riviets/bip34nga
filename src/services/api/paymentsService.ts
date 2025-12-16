import type { Payment, PaymentCallbackDto } from "../../types/payments";
import api from "./api";

export const paymentsService = {
  async createForOrder(orderId: number): Promise<Payment> {
    const res = await api.post(`/api/payments/orders/${orderId}`);
    return res.data;
  },

  async handleCallback(dto: PaymentCallbackDto): Promise<void> {
    await api.post("/api/payments/callback", dto);
  },
};
