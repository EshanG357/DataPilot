
import Card from "../../../components/ui/Card";

export default function DatasetEmptyState() {
  return (
    <Card class="dataset-empty-state">
      <div class="empty-state-icon">▤</div>

      <h3>No datasets yet</h3>

      <p class="muted">
        Your uploaded datasets will appear here.
        Start by importing a CSV or Excel file.
      </p>
    </Card>
  );
}
