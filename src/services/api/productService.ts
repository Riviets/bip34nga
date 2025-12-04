import type {
  Product,
  ProductSearchParams,
  ProductSearchResponse,
} from "../../types/product";
import api from "./api";

export const productService = {
  async getAll(): Promise<Product[]> {
    const response = await api.get("/api/product/all");
    return response.data;
  },

  async getById(id: number): Promise<Product> {
    const response = await api.get(`/api/product/${id}`);
    return response.data;
  },

  async search(params: ProductSearchParams): Promise<ProductSearchResponse> {
    const response = await api.get("/api/product/search", { params });
    return {
      products: response.data,
      totalCount: Number(response.headers["x-total-count"]) || 0,
    };
  },
};
