import { MECH, REWARDS, TRIGGERS, UNITS, type Program } from "@/lib/mock";

/** Hiển thị "type" của chương trình: ghi nhận khi · tính theo · thưởng bằng */
export default function Mechanic({ p }: { p: Program }) {
  const m = MECH[p.kind];
  return (
    <div className="flex flex-wrap gap-1">
      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">{TRIGGERS[m.trigger]}</span>
      <span className="rounded-md bg-brand-50 px-2 py-0.5 text-xs font-medium text-brand-700">{UNITS[m.unit]}</span>
      <span className="rounded-md bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800">{REWARDS[m.reward]}</span>
    </div>
  );
}
