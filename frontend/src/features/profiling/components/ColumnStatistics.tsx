
import Card from "../../../components/ui/Card";
import type { ColumnProfile } from "../types/profiling";

interface ColumnStatisticsProps {
  columns: ColumnProfile[];
}

function formatNumber(value: number | undefined): string {
  if (value === undefined) return "—";

  return value.toLocaleString("en-US", {
    maximumFractionDigits: 3,
  });
}

export default function ColumnStatistics(
  props: ColumnStatisticsProps
) {
  return (
    <Card class="profiling-table-card">
      <div class="profiling-table-wrapper">
        <table class="dataset-table">
          <thead>
            <tr>
              <th>Column</th>
              <th>Data type</th>
              <th>Missing</th>
              <th>Missing %</th>
              <th>Unique</th>
              <th>Mean</th>
              <th>Median</th>
              <th>Std. deviation</th>
              <th>Minimum</th>
              <th>Maximum</th>
            </tr>
          </thead>

          <tbody>
            {props.columns.map((column) => (
              <tr>
                <td class="dataset-name">{column.name}</td>
                <td>{column.dataType}</td>
                <td>{column.missingCount.toLocaleString()}</td>
                <td>{column.missingPercentage.toFixed(2)}%</td>
                <td>{column.uniqueCount.toLocaleString()}</td>

                <td>
                  {formatNumber(column.numericSummary?.mean)}
                </td>
                <td>
                  {formatNumber(column.numericSummary?.median)}
                </td>
                <td>
                  {formatNumber(
                    column.numericSummary?.standardDeviation
                  )}
                </td>
                <td>
                  {formatNumber(column.numericSummary?.minimum)}
                </td>
                <td>
                  {formatNumber(column.numericSummary?.maximum)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {props.columns.length === 0 && (
        <p class="profiling-empty-message">
          No column information is available.
        </p>
      )}
    </Card>
  );
}
