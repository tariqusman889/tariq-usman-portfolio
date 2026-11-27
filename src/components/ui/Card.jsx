export default function Card({ children, className = "", hover = true, ...props }) {
  return (
    <div
      className={`rounded-2xl bg-card border border-border p-6 transition-all duration-200 ${hover ? "hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5" : ""} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
