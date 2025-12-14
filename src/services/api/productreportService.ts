import api from "./api";
import type {
  ProductReport,
  CreateProductReportDto,
  UpdateProductReportReasonDto,
  UpdateProductReportStatusDto,
} from "../../types/productReport";

export const productReportService = {
  async getAll(): Promise<ProductReport[]> {
    const res = await api.get("/api/product-reports");
    return res.data;
  },

  async create(dto: CreateProductReportDto): Promise<ProductReport> {
    const res = await api.post("/api/product-reports", dto);
    return res.data;
  },

  async getById(id: number): Promise<ProductReport> {
    const res = await api.get(`/api/product-reports/${id}`);
    return res.data;
  },

  async delete(id: number): Promise<void> {
    await api.delete(`/api/product-reports/${id}`);
  },

  async getMyReports(): Promise<ProductReport[]> {
    const res = await api.get("/api/product-reports/my");
    return res.data;
  },

  async updateReason(
    id: number,
    dto: UpdateProductReportReasonDto
  ): Promise<ProductReport> {
    const res = await api.patch(`/api/product-reports/${id}/reason`, dto);
    return res.data;
  },

  async updateStatus(
    id: number,
    dto: UpdateProductReportStatusDto
  ): Promise<ProductReport> {
    const res = await api.patch(`/api/product-reports/${id}/status`, dto);
    return res.data;
  },
};
