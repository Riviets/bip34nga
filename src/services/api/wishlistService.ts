import api from "./api";
import type { Wishlist, AddToWishlistDto } from "../../types/wishlist";

export const wishlistService = {
  async getMyWishlist(): Promise<Wishlist> {
    const res = await api.get("/api/wishlists/my");
    return res.data;
  },

  async getAll(): Promise<Wishlist[]> {
    const res = await api.get("/api/wishlists");
    return res.data;
  },

  async addItem(dto: AddToWishlistDto): Promise<Wishlist> {
    const res = await api.post("/api/wishlists", dto);
    return res.data;
  },

  async removeItem(productId: number): Promise<void> {
    await api.delete(`/api/wishlists/${productId}`);
  },
};
