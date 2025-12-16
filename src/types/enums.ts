export const OrderStatus = {
  New: 1,
  Processing: 2,
  Shipped: 3,
  Delivered: 4,
  Completed: 5,
  Cancelled: 6,
  Returned: 7,
} as const;

export type OrderStatus = (typeof OrderStatus)[keyof typeof OrderStatus];

export const PaymentStatus = {
  Pending: 1,
  Paid: 2,
  Failed: 3,
  Refunded: 4,
} as const;

export type PaymentStatus = (typeof PaymentStatus)[keyof typeof PaymentStatus];

export const DeliveryMethod = {
  SelfPickup: 1,
  NovaPoshtaOffice: 2,
  NovaPoshtaCourier: 3,
  UkrPoshta: 4,
} as const;

export type DeliveryMethod =
  (typeof DeliveryMethod)[keyof typeof DeliveryMethod];

export const OrderStatusNames: Record<OrderStatus, string> = {
  [OrderStatus.New]: "New",
  [OrderStatus.Processing]: "Processing",
  [OrderStatus.Shipped]: "Shipped",
  [OrderStatus.Delivered]: "Delivered",
  [OrderStatus.Completed]: "Completed",
  [OrderStatus.Cancelled]: "Cancelled",
  [OrderStatus.Returned]: "Returned",
};

export const PaymentStatusNames: Record<PaymentStatus, string> = {
  [PaymentStatus.Pending]: "Pending",
  [PaymentStatus.Paid]: "Paid",
  [PaymentStatus.Failed]: "Failed",
  [PaymentStatus.Refunded]: "Refunded",
};

export const DeliveryMethodNames: Record<DeliveryMethod, string> = {
  [DeliveryMethod.SelfPickup]: "Self Pickup",
  [DeliveryMethod.NovaPoshtaOffice]: "Nova Poshta Office",
  [DeliveryMethod.NovaPoshtaCourier]: "Nova Poshta Courier",
  [DeliveryMethod.UkrPoshta]: "Ukr Poshta",
};
