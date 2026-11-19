export function SectionHeading({
  label,
  title,
  text,
  centered = false,
}: {
  label: string;
  title: React.ReactNode;
  text?: string;
  centered?: boolean;
}) {
  return (
    <div className={`section-heading ${centered ? "centered" : ""}`}>
      <span className="eyebrow">
        <span className="small-star">✳</span>
        {label}
      </span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}
