"use client";

import AppHeader from "@/components/mobile/app-header";
import { ME, ptx } from "@/lib/mock";

export default function Points() {
  return (
    <>
      <AppHeader title="Lịch sử điểm" />
      <div className="space-y-2 p-4">
        {ptx.filter((x) => x.dealer === ME).map((x) => (
          <div key={x.t} className="flex items-center gap-3 rounded-2xl bg-white p-3.5 shadow-[var(--shadow-soft)]">
            <span className="min-w-0 flex-1">
              <b className="block text-sm">{x.type}</b>
              <span className="text-xs text-mut">{x.prog} · {x.t}</span>
            </span>
            <b className={x.use > 0 ? "text-emerald-700" : "text-red-600"}>{x.use > 0 ? "+" : ""}{x.use}</b>
          </div>
        ))}
      </div>
    </>
  );
}
