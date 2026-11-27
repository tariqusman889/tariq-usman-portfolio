export default function SectionHeading({ eyebrow, title, description, align = "center" }) {
  return (
    <div className={`mb-6 ${align === "center" ? "text-center" : "text-left"}`}>
      {eyebrow && (
        <p className="text-sm font-semibold text-primary uppercase tracking-wide">{eyebrow}</p>
      )}
      <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-heading">{title}</h2>
      {description && (
        <p className="mt-3 text-body max-w-2xl mx-auto">{description}</p>
      )}
    </div>
  );
}
