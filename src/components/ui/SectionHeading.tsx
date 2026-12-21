interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  label,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-2xl ${alignment} ${className}`.trim()}>
      <p className="section-label">{label}</p>
      <h2 className="section-title mt-3 text-text">{title}</h2>
      {description && (
        <p className="mt-4 text-lg leading-8 text-text-secondary">{description}</p>
      )}
    </div>
  );
}
