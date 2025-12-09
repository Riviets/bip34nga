import api from "./api";
import type {
  Product,
  ProductFilterDto,
  CreateProductDto,
  UpdateProductDto,
  SetDiscountDto,
  PagedResult,
  ProductImage,
  ReorderImagesDto,
} from "../../types/product";

export const productService = {
  async getAll(params: ProductFilterDto): Promise<Product[]> {
    const res = await api.get("/api/products", { params });
    return res.data;
  },

  async getById(id: number): Promise<Product> {
    const res = await api.get(`/api/products/${id}`);
    return res.data;
  },

  async create(dto: CreateProductDto): Promise<Product> {
    const res = await api.post("/api/products", dto);
    return res.data;
  },

  async update(id: number, dto: UpdateProductDto): Promise<void> {
    await api.put(`/api/products/${id}`, dto);
  },

  async delete(id: number): Promise<void> {
    await api.delete(`/api/products/${id}`);
  },

  async getSimilar(id: number, limit: number = 4): Promise<Product[]> {
    const res = await api.get(`/api/products/${id}/similar`, {
      params: { limit },
    });
    return res.data;
  },

  async setDiscount(id: number, dto: SetDiscountDto): Promise<void> {
    await api.patch(`/api/products/${id}/discount`, dto);
  },

  async uploadImage(
    productId: number,
    file: File,
    isMainImage: boolean = false
  ): Promise<void> {
    const formData = new FormData();
    formData.append("productId", productId.toString());
    formData.append("file", file);
    formData.append("isMainImage", isMainImage.toString());

    await api.post(`/api/products/${productId}/images`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },

  async getImages(productId: number): Promise<ProductImage[]> {
    const res = await api.get(`/api/products/${productId}/images`);
    return res.data;
  },

  async getMainImage(productId: number): Promise<ProductImage> {
    const res = await api.get(`/api/products/${productId}/images/main`);
    return res.data;
  },

  async setMainImage(productId: number, imageId: number): Promise<void> {
    await api.put(`/api/products/${productId}/images/${imageId}/main`);
  },

  async reorderImages(productId: number, dto: ReorderImagesDto): Promise<void> {
    await api.put(`/api/products/${productId}/images/reorder`, dto);
  },

  async deleteImage(imageId: number): Promise<void> {
    await api.delete(`/api/products/images/${imageId}`);
  },
};
