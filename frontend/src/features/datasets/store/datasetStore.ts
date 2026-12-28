
import { createSignal } from "solid-js";
import { parseDataset } from "../services/datasetParser";
import type { DatasetPreview } from "../types/datasetPreview";

const [selectedFile, setSelectedFile] =
  createSignal<File | null>(null);

const [preview, setPreview] =
  createSignal<DatasetPreview | null>(null);

const [isParsing, setIsParsing] =
  createSignal(false);

const [parseError, setParseError] =
  createSignal("");

let parseRequestId = 0;

async function selectDataset(file: File | null) {
  const requestId = ++parseRequestId;

  setSelectedFile(file);
  setPreview(null);
  setParseError("");

  if (!file) {
    setIsParsing(false);
    return;
  }

  setIsParsing(true);

  try {
    const result = await parseDataset(file);

    if (requestId === parseRequestId) {
      setPreview(result);
    }
  } catch (error) {
    if (requestId === parseRequestId) {
      setParseError(
        error instanceof Error
          ? error.message
          : "Could not read this dataset."
      );
    }
  } finally {
    if (requestId === parseRequestId) {
      setIsParsing(false);
    }
  }
}

export const datasetStore = {
  selectedFile,
  preview,
  isParsing,
  parseError,
  selectDataset,
};
