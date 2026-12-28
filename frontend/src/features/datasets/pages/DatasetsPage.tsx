
import { createSignal } from "solid-js";

import PageHeader from "../../../components/ui/PageHeader";
import DatasetUpload from "../components/DatasetUpload";
import DatasetList from "../components/DatasetList";
import DatasetPreviewTable from "../components/DatasetPreviewTable";

import { parseDataset } from "../services/datasetParser";
import type { DatasetPreview } from "../types/datasetPreview";

export default function DatasetsPage() {
  const [selectedFile, setSelectedFile] = createSignal<File | null>(null);
  const [preview, setPreview] = createSignal<DatasetPreview | null>(null);
  const [isParsing, setIsParsing] = createSignal(false);
  const [parseError, setParseError] = createSignal("");

  // Prevent an older parsing request from overwriting newer results.
  let parseRequestId = 0;

  async function handleFileSelected(file: File | null) {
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

  return (
    <div class="dashboard">
      <PageHeader
        eyebrow="WORKSPACE"
        title="Datasets"
        description="Upload, organise and manage your datasets."
      />

      <div class="dataset-workspace">
        <DatasetUpload
          onFileSelected={handleFileSelected}
        />

        <DatasetList
  file={selectedFile()}
  preview={preview()}
  isParsing={isParsing()}
  parseError={parseError()}
  onRemove={() => handleFileSelected(null)}
/>

        {isParsing() && (
          <div class="dataset-feedback">
            Reading dataset...
          </div>
        )}

        {parseError() && (
          <div class="dataset-parse-error" role="alert">
            {parseError()}
          </div>
        )}

        {preview() && (
          <DatasetPreviewTable preview={preview()!} />
        )}
      </div>
    </div>
  );
}
