import api from "./api";
import type { Cart, AddToCartDto, UpdateCartItemDto } from "../../types/cart";

export const cartService = {
  async getAll(): Promise<Cart[]> {
    const res = await api.get("/api/carts");
    return res.data;
  },

  async getMyCart(): Promise<Cart> {
    const res = await api.get("/api/carts/my");
    return res.data;
  },

  async addItem(dto: AddToCartDto): Promise<Cart> {
    const res = await api.post("/api/carts/items", dto);
    return res.data;
  },

  async updateQuantity(productId: number, quantity: number): Promise<Cart> {
    const dto: UpdateCartItemDto = { quantity };
    const res = await api.patch(`/api/carts/items/${productId}`, dto);
    return res.data;
  },

  async removeItem(productId: number): Promise<void> {
    await api.delete(`/api/carts/items/${productId}`);
  },
};
