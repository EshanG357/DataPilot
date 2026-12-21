
interface StatusBadgeProps {
  status: "ready" | "processing" | "failed" | "draft";
}

const statusLabels = {
  ready: "Ready",
  processing: "Processing",
  failed: "Failed",
  draft: "Draft",
};

export default function StatusBadge(props: StatusBadgeProps) {
  return (
    <span class={`status-badge status-${props.status}`}>
      <span class="status-indicator" />
      {statusLabels[props.status]}
    </span>
  );
}
