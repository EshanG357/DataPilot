
import Card from "../../../components/ui/Card";
import DatasetEmptyState from "./DatasetEmptyState";

interface DatasetListProps {
  file: File | null;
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
  const getFileFormat = () => {
    return props.file?.name.split(".").pop()?.toUpperCase() ?? "";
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

                  <td>—</td>

                  <td>—</td>

                  <td>
                    <span class="dataset-pending-status">
                      Selected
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
            This file is selected locally. It has not yet been uploaded.
            Row and column information will be available after processing.
          </p>
        </Card>
      ) : (
        <DatasetEmptyState />
      )}
    </section>
  );
}
