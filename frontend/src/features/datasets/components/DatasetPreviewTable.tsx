
import type { DatasetPreview } from "../types/datasetPreview";
import Card from "../../../components/ui/Card";

interface DatasetPreviewTableProps {
  preview: DatasetPreview;
}

export default function DatasetPreviewTable(
  props: DatasetPreviewTableProps
) {
  return (
    <section class="dataset-preview-section">
      <div class="dataset-section-heading">
        <h3>Dataset preview</h3>
        <span class="dataset-count">
          First {props.preview.rows.length} of {props.preview.totalRows} rows
        </span>
      </div>

      <div class="dataset-preview-summary">
        <Card>
          <span>Total rows</span>
          <strong>{props.preview.totalRows.toLocaleString()}</strong>
        </Card>

        <Card>
          <span>Total columns</span>
          <strong>{props.preview.totalColumns}</strong>
        </Card>

        <Card>
          <span>Worksheet</span>
          <strong>{props.preview.sheetName}</strong>
        </Card>
      </div>

      <Card class="dataset-preview-card">
        <div class="dataset-table-wrapper">
          <table class="dataset-table">
            <thead>
              <tr>
                <th>#</th>
                {props.preview.columns.map((column) => (
                  <th>{column}</th>
                ))}
              </tr>
            </thead>

            <tbody>
              {props.preview.rows.map((row, rowIndex) => (
                <tr>
                  <td>{rowIndex + 1}</td>

                  {row.map((value) => (
                    <td>
                      {value === null || value === undefined
                        ? "—"
                        : String(value)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p class="dataset-table-note">
          Showing a preview of the first 10 data rows.
          The complete dataset remains available for later processing.
        </p>
      </Card>
    </section>
  );
}
