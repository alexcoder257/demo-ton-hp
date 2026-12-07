"use client";

import AppHeader from "@/components/mobile/app-header";
import Photo from "@/components/photo";
import StatusTag from "@/components/status-tag";
import { ME, scans } from "@/lib/mock";

export default function History() {
  return (
    <>
      <AppHeader title="Lịch sử quét mã" />
      <div className="space-y-2 p-4">
        {scans.filter((s) => s.dealer === ME).map((s) => (
          <div key={s.t + s.code} className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-[var(--shadow-soft)]">
            <span className="relative size-12 shrink-0 overflow-hidden rounded-xl" title="Ảnh chụp khi quét"><Photo src={s.kind === "ngoài" ? "/images/news/warehouse.webp" : "/images/news/coil-factory.webp"} alt="Ảnh chụp khi quét" sizes="48px" /></span>
            <span className="min-w-0 flex-1">
              <b className="block text-sm">{s.code} · quét {s.kind}</b>
              <span className="text-xs text-mut">{s.t}</span>
            </span>
            <StatusTag s={s.result} />
          </div>
        ))}
      </div>
    </>
  );
}
