import type { Product } from "./product";

export interface AiSearchFilters {
  players?: number;
  playtime_max?: number;
  age?: number;
  category?: string;
}

export interface AiSearchRequest {
  query: string;
  filters?: AiSearchFilters;
}

export interface AiSearchProduct {
  product: Product;
  score: number;
  summary_text: string;
}

export type AiSearchResponse = AiSearchProduct[];
