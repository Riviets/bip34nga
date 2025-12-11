import type { Product } from "./product";

export interface WishlistItem {
  id: number;
  productId: number;
  productName: string;
  price: number;
}

export interface WishlistResponse {
  id: number;
  userId: string;
  items: WishlistItem[];
}

export interface Wishlist {
  id: number;
  userId: string;
  items: Product[];
}

export interface AddToWishlistDto {
  productId: number;
}
