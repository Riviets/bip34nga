import type { Product } from "./product";

export interface Wishlist {
  id: number;
  userId: string;
  items: Product[];
}

export interface AddToWishlistDto {
  productId: number;
}
