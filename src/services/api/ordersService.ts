import type {
  CreateOrderDto,
  Order,
  OrderFilterDto,
  PaginatedResponse,
  UpdateOrderStatusDto,
  UpdatePaymentStatusDto,
} from "../../types/orders";
import api from "./api";

export const ordersService = {
  async getAll(params?: OrderFilterDto): Promise<PaginatedResponse<Order>> {
    const res = await api.get("/api/orders", { params });
    return res.data;
  },

  async create(dto: CreateOrderDto): Promise<Order> {
    const res = await api.post("/api/orders", dto);
    return res.data;
  },

  async getMy(params?: OrderFilterDto): Promise<PaginatedResponse<Order>> {
    const res = await api.get("/api/orders/my", { params });
    return res.data;
  },

  async getById(id: number): Promise<Order> {
    const res = await api.get(`/api/orders/${id}`);
    return res.data;
  },

  async delete(id: number): Promise<void> {
    await api.delete(`/api/orders/${id}`);
  },

  async updateStatus(id: number, dto: UpdateOrderStatusDto): Promise<void> {
    await api.patch(`/api/orders/${id}/status`, dto);
  },

  async updatePaymentStatus(
    id: number,
    dto: UpdatePaymentStatusDto
  ): Promise<void> {
    await api.patch(`/api/orders/${id}/payment-status`, dto);
  },
};
