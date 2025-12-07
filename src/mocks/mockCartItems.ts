import type { CartItemType } from "../types/cartItem";

export const mockCartItems: CartItemType[] = [
  {
    id: 1,
    name: "Catan",
    price: 44.99,
    quantity: 1,
    imageUrl: "https://picsum.photos/seed/catan/200/200",
  },
  {
    id: 2,
    name: "Pandemic",
    price: 39.5,
    quantity: 2,
    imageUrl: "https://picsum.photos/seed/pandemic/200/200",
  },
  {
    id: 3,
    name: "Ticket to Ride",
    price: 49.99,
    quantity: 1,
    imageUrl: "https://picsum.photos/seed/ticket/200/200",
  },
];
