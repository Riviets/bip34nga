export interface ProductReport {
  id: number;
  productId: number;
  reason: string;
  status: string;
  userId?: string;
  createdAt?: string;
}

export interface CreateProductReportDto {
  productId: number;
  reason: string;
}

export interface UpdateProductReportReasonDto {
  reason: string;
}

export interface UpdateProductReportStatusDto {
  status: string;
}
