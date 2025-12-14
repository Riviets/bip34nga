export interface Comment {
  id: number;
  content: string;
  userId: string;
  userName: string;
  productId: number;
  createdAt: string;
  updatedAt?: string;
}

export interface CreateCommentDto {
  content: string;
}

export interface UpdateCommentDto {
  content: string;
}

export interface CommentPaginationDto {
  PageNumber?: number;
  PageSize?: number;
}

export interface PagedResult<T> {
  items: T[];
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  totalCount: number;
}
