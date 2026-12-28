
import Card from "../../../components/ui/Card";
import DatasetEmptyState from "./DatasetEmptyState";
import type { DatasetPreview } from "../types/datasetPreview";

interface DatasetListProps {
  file: File | null;
  preview: DatasetPreview | null;
  isParsing: boolean;
  parseError: string;
  onRemove: () => void;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function DatasetList(props: DatasetListProps) {
  const getFileFormat = () =>
    props.file?.name.split(".").pop()?.toUpperCase() ?? "";

  const getStatus = () => {
    if (props.isParsing) return "Processing";
    if (props.parseError) return "Error";
    if (props.preview) return "Ready";
    return "Selected";
  };

  return (
    <section class="dataset-list-section">
      <div class="dataset-section-heading">
        <h3>Your datasets</h3>

        <span class="dataset-count">
          {props.file ? "1 selected file" : "0 datasets"}
        </span>
      </div>

      {props.file ? (
        <Card class="dataset-table-card">
          <div class="dataset-table-wrapper">
            <table class="dataset-table">
              <thead>
                <tr>
                  <th>Dataset</th>
                  <th>Format</th>
                  <th>Size</th>
                  <th>Rows</th>
                  <th>Columns</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td class="dataset-name">
                    {props.file.name}
                  </td>

                  <td>{getFileFormat()}</td>

                  <td>{formatFileSize(props.file.size)}</td>

                  <td>
                    {props.preview
                      ? props.preview.totalRows.toLocaleString()
                      : "—"}
                  </td>

                  <td>
                    {props.preview
                      ? props.preview.totalColumns
                      : "—"}
                  </td>

                  <td>
                    <span class="dataset-pending-status">
                      {getStatus()}
                    </span>
                  </td>

                  <td>
                    <button
                      type="button"
                      class="remove-file-button"
                      onClick={props.onRemove}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p class="dataset-table-note">
            {props.parseError
              ? "The selected file could not be processed. Check the error message above."
              : props.preview
                ? "Dataset processed successfully. The file is currently selected locally and has not yet been uploaded."
                : props.isParsing
                  ? "Reading dataset contents..."
                  : "This file is selected locally and has not yet been processed."}
          </p>
        </Card>
      ) : (
        <DatasetEmptyState />
      )}
    </section>
  );
}
