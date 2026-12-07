import type { ReactNode } from "react";

export default function StatCard({
  label,
  value,
  icon,
  hint,
  hot = false,
  danger = false,
}: {
  label: string;
  value: ReactNode;
  icon?: ReactNode;
  hint?: ReactNode;
  hot?: boolean;
  danger?: boolean;
}) {
  if (hot)
    return (
      <div className="bg-ocean ring-deco relative overflow-hidden rounded-2xl p-5 text-white shadow-[var(--shadow-glow)]">
        <div className="flex items-center justify-between text-sm text-white/90">
          {label}
          {icon && <span className="grid size-9 place-items-center rounded-xl bg-white/15 text-lg">{icon}</span>}
        </div>
        <div className="mt-2 text-[26px] font-extrabold tracking-tight tabular-nums">{value}</div>
        {hint && <div className="mt-1 text-xs text-white/90">{hint}</div>}
      </div>
    );
  return (
    <div className="card-soft p-5">
      <div className="flex items-center justify-between text-sm text-mut">
        {label}
        {icon && (
          <span
            className={`grid size-9 place-items-center rounded-xl text-lg ${
              danger ? "bg-red-50 text-red-600" : "bg-brand-50 text-brand-600"
            }`}
          >
            {icon}
          </span>
        )}
      </div>
      <div className={`mt-2 text-[26px] font-extrabold tracking-tight tabular-nums ${danger ? "text-red-600" : "text-ink"}`}>
        {value}
      </div>
      {hint && <div className="mt-1 text-xs text-mut">{hint}</div>}
    </div>
  );
}
