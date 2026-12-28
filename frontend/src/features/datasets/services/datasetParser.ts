
import * as XLSX from "xlsx";
import Papa from "papaparse";

import type { DatasetPreview } from "../types/datasetPreview";

const PREVIEW_LIMIT = 10;

function parseCsv(file: File): Promise<DatasetPreview> {
  return new Promise((resolve, reject) => {
    Papa.parse<Record<string, unknown>>(file, {
      header: true,
      skipEmptyLines: "greedy",
      dynamicTyping: true,

      complete(results) {
        // Reject malformed rows and broken CSV quotation marks.
        if (results.errors.length > 0) {
          const firstError = results.errors[0];

          reject(
            new Error(
              `Invalid CSV structure: ${firstError.message}`
            )
          );
          return;
        }

        const columns = results.meta.fields ?? [];

        if (columns.length === 0) {
          reject(new Error("No column headers were found."));
          return;
        }

        const rows = results.data.map((record) =>
          columns.map((column) => {
            const value = record[column];

            if (
              value === null ||
              value === undefined ||
              value === ""
            ) {
              return null;
            }

            if (
              typeof value === "string" ||
              typeof value === "number" ||
              typeof value === "boolean"
            ) {
              return value;
            }

            return String(value);
          })
        );

        resolve({
          fileName: file.name,
          sheetName: "CSV",
          columns,
          rows: rows.slice(0, PREVIEW_LIMIT),
          totalRows: rows.length,
          totalColumns: columns.length,
        });
      },

      error(error) {
        reject(new Error(`Could not read CSV: ${error.message}`));
      },
    });
  });
}


export async function parseDataset(
  file: File
): Promise<DatasetPreview> {
  try {
    if (file.name.toLowerCase().endsWith(".csv")) {
      return await parseCsv(file);
    }

    const buffer = await file.arrayBuffer();

    const workbook = XLSX.read(buffer, {
      type: "array",
      cellDates: true,
    });

    const sheetName = workbook.SheetNames[0];

    if (!sheetName) {
      throw new Error("The workbook contains no worksheets.");
    }

    const worksheet = workbook.Sheets[sheetName];

    const rawRows = XLSX.utils.sheet_to_json<
      (string | number | boolean | null)[]
    >(worksheet, {
      header: 1,
      defval: null,
      blankrows: false,
      raw: true,
    });

    if (rawRows.length === 0) {
      throw new Error("The selected dataset is empty.");
    }

    const headers = rawRows[0];

    const columns = headers.map((value, index) => {
      const name = String(value ?? "").trim();
      return name || `Column ${index + 1}`;
    });

    if (columns.length === 0) {
      throw new Error("No columns were found in the dataset.");
    }

    const dataRows = rawRows.slice(1);

    const previewRows = dataRows
      .slice(0, PREVIEW_LIMIT)
      .map((row) =>
        columns.map((_, index) => row[index] ?? null)
      );

    return {
      fileName: file.name,
      sheetName,
      columns,
      rows: previewRows,
      totalRows: dataRows.length,
      totalColumns: columns.length,
    };
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Could not parse dataset: ${error.message}`);
    }

    throw new Error(
      "An unexpected error occurred while parsing the dataset."
    );
  }
}
