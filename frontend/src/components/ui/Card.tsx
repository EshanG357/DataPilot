
interface CardProps {
  children: any;
  title?: string;
  class?: string;
}

export default function Card(props: CardProps) {
  return (
    <section class={`ui-card ${props.class ?? ""}`}>
      {props.title && (
        <h3 class="ui-card-title">{props.title}</h3>
      )}

      <div class="ui-card-content">
        {props.children}
      </div>
    </section>
  );
}
