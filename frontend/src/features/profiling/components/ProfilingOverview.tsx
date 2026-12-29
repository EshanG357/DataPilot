
import Card from "../../../components/ui/Card";
import type { DatasetProfile } from "../types/profiling";

interface ProfilingOverviewProps {
  profile: DatasetProfile;
}

export default function ProfilingOverview(
  props: ProfilingOverviewProps
) {
  const stats = () => [
    {
      label: "Total rows",
      value: props.profile.totalRows.toLocaleString(),
      description: "Dataset records",
    },
    {
      label: "Total columns",
      value: props.profile.totalColumns.toLocaleString(),
      description: "Dataset features",
    },
    {
      label: "Missing values",
      value: props.profile.missingValues.toLocaleString(),
      description: "Empty or null cells",
    },
    {
      label: "Duplicate rows",
      value: props.profile.duplicateRows.toLocaleString(),
      description: "Repeated records",
    },
  ];

  return (
    <div class="profiling-overview">
      {stats().map((stat) => (
        <Card>
          <div class="profiling-stat-content">
            <span class="profiling-stat-label">
              {stat.label}
            </span>

            <strong class="profiling-stat-value">
              {stat.value}
            </strong>

            <span class="profiling-stat-description">
              {stat.description}
            </span>
          </div>
        </Card>
      ))}
    </div>
  );
}
