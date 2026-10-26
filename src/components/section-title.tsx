export function SectionTitle({
  label,
  title,
  description,
  as: Heading = "h2",
}: {
  label: string;
  title: string;
  description?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className="section-title">
      <span className="eyebrow">
        <span className="label-line" />
        {label}
      </span>
      <Heading>{title}</Heading>
      {description && <p>{description}</p>}
    </div>
  );
}
