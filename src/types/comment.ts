export interface Comment {
  id: number;
  text: string;
  rating?: number;
  userName?: string;
  userId: string;
  productId: number;
  createdAt: string;
  updatedAt?: string;
}

export interface PagedResult<T> {
  items: T[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
}

export interface CommentPaginationDto {
  PageNumber?: number;
  PageSize?: number;
}

export interface CreateCommentDto {
  text: string;
  rating?: number;
}

export interface UpdateCommentDto {
  text: string;
  rating?: number;
}
