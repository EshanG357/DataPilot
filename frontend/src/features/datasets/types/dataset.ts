
export type DatasetFileType = "csv" | "xlsx" | "xls";

export type DatasetStatus =
  | "ready"
  | "processing"
  | "failed";

export interface Dataset {
  id: string;
  name: string;
  fileType: DatasetFileType;
  sizeBytes: number;
  uploadedAt: string;
  rows: number;
  columns: number;
  status: DatasetStatus;
}
