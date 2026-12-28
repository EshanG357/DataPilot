
export interface DatasetPreview {
  fileName: string;
  sheetName: string;
  columns: string[];
  rows: (string | number | boolean | null)[][];
  totalRows: number;
  totalColumns: number;
}
