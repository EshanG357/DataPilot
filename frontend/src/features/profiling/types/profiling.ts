
export type ColumnDataType =
  | "integer"
  | "float"
  | "string"
  | "boolean"
  | "date"
  | "unknown";

export interface NumericSummary {
  mean: number;
  median: number;
  standardDeviation: number;
  minimum: number;
  maximum: number;
}

export interface ColumnProfile {
  name: string;
  dataType: ColumnDataType;
  missingCount: number;
  missingPercentage: number;
  uniqueCount: number;
  numericSummary?: NumericSummary;
}

export interface DatasetProfile {
  datasetId: string;
  fileName: string;
  totalRows: number;
  totalColumns: number;
  missingValues: number;
  duplicateRows: number;
  memoryUsageBytes: number;
  columns: ColumnProfile[];
  profiledAt: string;
}
