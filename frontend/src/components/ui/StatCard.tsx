
import Card from "./Card";

interface StatCardProps {
  label: string;
  value: string | number;
  description: string;
}

export default function StatCard(props: StatCardProps) {
  return (
    <Card class="stat-card">
      <span class="stat-label">{props.label}</span>

      <strong>{props.value}</strong>

      <span class="stat-description">
        {props.description}
      </span>
    </Card>
  );
}
