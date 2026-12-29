
import Papa from "papaparse";
import * as XLSX from "xlsx";

export interface FullDataset {
  columns: string[];
  rows: Record<string, unknown>[];
  totalRows: number;
  totalColumns: number;
}

export async function readFullDataset(
  file: File
): Promise<FullDataset> {
  const extension = file.name.split(".").pop()?.toLowerCase();

  let rows: Record<string, unknown>[];

  if (extension === "csv") {
    const text = await file.text();

    const result = Papa.parse<Record<string, unknown>>(text, {
      header: true,
      skipEmptyLines: "greedy",
      dynamicTyping: true,
    });

    if (result.errors.length > 0) {
      throw new Error(
        `Could not read CSV: ${result.errors[0].message}`
      );
    }

    rows = result.data.map((row) => {
      const cleanedRow: Record<string, unknown> = {};

      for (const [key, value] of Object.entries(row)) {
        cleanedRow[key] =
          typeof value === "string" && value.trim() === ""
            ? null
            : value;
      }

      return cleanedRow;
    });
  } else if (extension === "xlsx" || extension === "xls") {
    const buffer = await file.arrayBuffer();
    const workbook = XLSX.read(buffer, { type: "array" });

    const firstSheetName = workbook.SheetNames[0];

    if (!firstSheetName) {
      throw new Error("The Excel file contains no worksheets.");
    }

    const worksheet = workbook.Sheets[firstSheetName];

    const data = XLSX.utils.sheet_to_json<unknown[]>(worksheet, {
      header: 1,
      defval: null,
      raw: true,
      blankrows: false,
    });

    if (data.length === 0) {
      throw new Error("The worksheet is empty.");
    }

    const columns = data[0].map((value, index) => {
      const name = String(value ?? "").trim();
      return name || `Column ${index + 1}`;
    });

    rows = data.slice(1).map((values) => {
      const row: Record<string, unknown> = {};

      columns.forEach((column, index) => {
        const value = values[index];

        row[column] =
          typeof value === "string" && value.trim() === ""
            ? null
            : value ?? null;
      });

      return row;
    });

    return {
      columns,
      rows,
      totalRows: rows.length,
      totalColumns: columns.length,
    };
  } else {
    throw new Error("Unsupported file format.");
  }

  const columns = rows.length > 0
    ? Object.keys(rows[0])
    : [];

  return {
    columns,
    rows,
    totalRows: rows.length,
    totalColumns: columns.length,
  };
}

import type {
  ColumnDataType,
  ColumnProfile,
  DatasetProfile,
  NumericSummary,
} from "../types/profiling";

function isMissing(value: unknown): boolean {
  return (
    value === null ||
    value === undefined ||
    (typeof value === "string" && value.trim() === "")
  );
}

function detectDataType(values: unknown[]): ColumnDataType {
  const nonMissing = values.filter((value) => !isMissing(value));

  if (nonMissing.length === 0) return "unknown";

  if (nonMissing.every((value) => typeof value === "boolean")) {
    return "boolean";
  }

  if (nonMissing.every((value) => typeof value === "number")) {
    return nonMissing.every((value) => Number.isInteger(value))
      ? "integer"
      : "float";
  }

  const isDate = (value: unknown) => {
    if (typeof value !== "string") return false;

    const text = value.trim();

    // Avoid interpreting ordinary numbers as dates.
    if (!/[/-]|T/.test(text)) return false;

    return !Number.isNaN(Date.parse(text));
  };

  if (nonMissing.every(isDate)) return "date";

  if (nonMissing.every((value) => typeof value === "string")) {
    return "string";
  }

  return "unknown";
}

function calculateNumericSummary(
  values: unknown[]
): NumericSummary | undefined {
  const numbers = values.filter(
    (value): value is number =>
      typeof value === "number" && Number.isFinite(value)
  );

  if (numbers.length === 0) return undefined;

  const sorted = [...numbers].sort((a, b) => a - b);

  const mean =
    numbers.reduce((sum, value) => sum + value, 0) /
    numbers.length;

  const middle = Math.floor(sorted.length / 2);

  const median =
    sorted.length % 2 === 0
      ? (sorted[middle - 1] + sorted[middle]) / 2
      : sorted[middle];

  const variance =
    numbers.reduce(
      (sum, value) => sum + (value - mean) ** 2,
      0
    ) / numbers.length;

  return {
    mean,
    median,
    standardDeviation: Math.sqrt(variance),
    minimum: sorted[0],
    maximum: sorted[sorted.length - 1],
  };
}

export function profileDataset(
  dataset: FullDataset,
  file: File
): DatasetProfile {
  const columns: ColumnProfile[] = dataset.columns.map((name) => {
    const values = dataset.rows.map((row) => row[name]);

    const missingCount = values.filter(isMissing).length;
    const nonMissingValues = values.filter(
      (value) => !isMissing(value)
    );

    const dataType = detectDataType(values);

    return {
      name,
      dataType,
      missingCount,
      missingPercentage:
        dataset.totalRows === 0
          ? 0
          : (missingCount / dataset.totalRows) * 100,
      uniqueCount: new Set(nonMissingValues).size,
      numericSummary:
        dataType === "integer" || dataType === "float"
          ? calculateNumericSummary(values)
          : undefined,
    };
  });

  const missingValues = columns.reduce(
    (total, column) => total + column.missingCount,
    0
  );

  const seenRows = new Set<string>();
  let duplicateRows = 0;

  for (const row of dataset.rows) {
    const rowKey = JSON.stringify(
      dataset.columns.map((column) => row[column] ?? null)
    );

    if (seenRows.has(rowKey)) {
      duplicateRows++;
    } else {
      seenRows.add(rowKey);
    }
  }

  // Approximation of the parsed data's serialized memory footprint.
  const memoryUsageBytes = new TextEncoder().encode(
    JSON.stringify(dataset.rows)
  ).length;

  return {
    datasetId: `${file.name}-${file.lastModified}-${file.size}`,
    fileName: file.name,
    totalRows: dataset.totalRows,
    totalColumns: dataset.totalColumns,
    missingValues,
    duplicateRows,
    memoryUsageBytes,
    columns,
    profiledAt: new Date().toISOString(),
  };
}
