export interface DeliveryAddress {
  city: string;
  street: string;
  building: string;
  apartment: string;
  postalCode: string;
  region: string;
}

export interface OrderItem {
  productId: number;
  productName?: string;
  productImage?: string;
  quantity: number;
  price?: number;
}

export interface CreateOrderDto {
  recipientName: string;
  recipientPhone: string;
  deliveryAddress: DeliveryAddress;
  deliveryMethod: number;
  items: { productId: number; quantity: number }[];
}

export interface PaginatedResponse<T> {
  items: T[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
}

export interface OrderFilterDto {
  status?: number;
  paymentStatus?: number;
  dateFrom?: string;
  dateTo?: string;
  page?: number;
  limit?: number;
}

export interface UpdateOrderStatusDto {
  statusId: number;
}

export interface UpdatePaymentStatusDto {
  statusId: number;
}

export interface Order {
  id: number;
  recipientName?: string;
  recipientPhone?: string;
  deliveryAddress?: DeliveryAddress;
  deliveryMethod?: number;

  statusId?: number;
  statusName?: string;

  paymentStatusId?: number;

  items: OrderItem[];

  totalAmount?: number;
  total?: number;
  bonusTotal?: number;

  userEmail?: string;
  userId?: number | null;

  createdAt: string;
  updatedAt?: string;
}
