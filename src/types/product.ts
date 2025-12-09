export interface Product {
  id: number;
  name: string;
  categories: string[];
  price: number;
  description: string;
  stockQuantity: number;
  imageUrl: string | null;
  images?: ProductImage[];
  bonusRate?: number;
  maxBonusPaymentPercent?: number;
  rating?: number;
  isInStock?: boolean;
}

export interface ProductImage {
  id: number;
  url: string;
  isMain: boolean;
}

export interface PagedResult<T> {
  items: T[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
}

export interface ProductFilterDto {
  SearchText?: string;
  Category?: string;
  MinPrice?: number;
  MaxPrice?: number;
  InStock?: boolean;
  SortBy?: string;
  PageNumber?: number;
  PageSize?: number;
}

export interface CreateProductDto {
  name: string;
  categories: string[];
  price: number;
  description: string;
  stockQuantity: number;
}

export interface UpdateProductDto {
  name: string;
  categories: string[];
  price: number;
  description: string;
  inStockOnly?: boolean;
}

export interface SetDiscountDto {
  discountPercent: number;
}

export interface ReorderImagesDto {
  imageIds: number[];
}
