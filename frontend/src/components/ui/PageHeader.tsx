
interface PageHeaderProps {
  title: string;
  description: string;
  eyebrow?: string;
  action?: any;
}

export default function PageHeader(props: PageHeaderProps) {
  return (
    <div class="page-heading">
      <div>
        {props.eyebrow && (
          <p class="eyebrow">{props.eyebrow}</p>
        )}

        <h2>{props.title}</h2>

        <p class="muted">{props.description}</p>
      </div>

      {props.action && (
        <div class="page-heading-action">
          {props.action}
        </div>
      )}
    </div>
  );
}
