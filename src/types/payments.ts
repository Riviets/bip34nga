export interface PaymentCallbackDto {
  paymentId?: string;
  orderId?: number;
  status?: string;
  amount?: number;
  transactionId?: string;
  signature?: string;
  [key: string]: any;
}

export interface Payment {
  id: number;
  orderId: number;
  amount: number;
  status: string;
  paymentUrl?: string;
  transactionId?: string;
  createdAt: string;
  updatedAt: string;
}
