export function Progress({
  value,
  label,
  className = "",
}: {
  value: number; // 0..1
  label?: string;
  className?: string;
}) {
  const pct = Math.min(1, Math.max(0, value)) * 100;
  return (
    <div className={className}>
      {label && <p className="mb-1.5 text-xs uppercase tracking-[0.18em] text-muted">{label}</p>}
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pct)}
        className="h-2 w-full overflow-hidden rounded-full bg-soft"
      >
        <div
          className="h-full rounded-full bg-linear-to-r from-aurora-a via-gold to-aurora-b transition-[width] duration-700 ease-out"
          style={{ width: `${pct.toFixed(1)}%` }}
        />
      </div>
    </div>
  );
}
