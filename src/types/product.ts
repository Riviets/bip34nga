export interface Product {
  id: number;
  name: string;
  description?: string | null;
  price: number;
  stock: number;
  category?: string | null;
  imageUrl?: string | null;
  bonusRate: number;
  maxBonusPaymentPercent: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProductSearchParams {
  text?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  inStockOnly?: boolean;
  sort?: string;
  skip?: number;
  take?: number;
}

export interface ProductSearchResponse {
  products: Product[];
  totalCount: number;
}
