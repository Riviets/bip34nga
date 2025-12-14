export const ReportStatus = {
  Pending: 0,
  Reviewed: 1,
  Resolved: 2,
  Rejected: 3,
} as const;

export type ReportStatus = (typeof ReportStatus)[keyof typeof ReportStatus];

export interface CommentReport {
  id: number;
  userId: string;
  commentId: number;
  reason: string;
  status: ReportStatus;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateCommentReportDto {
  reason: string;
}

export interface UpdateCommentReportReasonDto {
  reason: string;
}

export interface UpdateCommentReportStatusDto {
  status: ReportStatus;
}
