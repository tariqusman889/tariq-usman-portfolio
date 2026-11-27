export default function Chip({ children, className = "", dot, basic }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-bg-alt border border-border text-body ${className}`}
    >
      {dot && <span className="w-1.5 h-1.5 rounded-full bg-primary" />}
      {children}
      {basic && (
        <span className="ml-1 px-1.5 py-0.5 rounded text-[10px] font-semibold uppercase bg-amber-500/15 text-amber-500">
          Basic
        </span>
      )}
    </span>
  );
}
