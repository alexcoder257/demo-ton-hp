"use client";

import { useState } from "react";
import AppHeader from "@/components/mobile/app-header";
import { Chip } from "@/components/mobile/ui";
import { acc, kgProg, ME } from "@/lib/mock";
import { fmt } from "@/lib/format";

const MAP: Record<string, string | null> = { "Tất cả": null, "Đã tích lũy": "Đã tích lũy", "Đã trừ": "Đã hủy", "Đã chuyển": "Đã chuyển" };

export default function Codes() {
  const [f, setF] = useState("Tất cả");
  const list = acc.filter((a) => a.dealer === ME && (!MAP[f] || a.status === MAP[f]));
  return (
    <>
      <AppHeader title="Mã đã ghi nhận" />
      <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 pt-4">
        {Object.keys(MAP).map((x) => <Chip key={x} on={f === x} onClick={() => setF(x)}>{x}</Chip>)}
      </div>
      <div className="space-y-2 p-4">
        {list.map((a) => {
          const plus = a.status === "Đã tích lũy";
          return (
            <div key={a.code} className="flex items-center gap-3 rounded-2xl bg-white p-3.5 shadow-[var(--shadow-soft)]">
              <span className="min-w-0 flex-1">
                <b className="block text-sm">{a.code}</b>
                <span className="text-xs text-mut">{a.t}{a.why && ` · ${a.why}`}</span>
              </span>
              <span className={`text-right text-sm font-bold ${plus ? "text-emerald-700" : "text-red-600"}`}>
                {plus ? "+" : "−"}{fmt(a.kg)} kg
                <span className="block text-xs font-medium">{plus ? "+" : "−"}{fmt(a.kg * (kgProg().price ?? 0))} đ</span>
              </span>
            </div>
          );
        })}
        {!list.length && <p className="py-10 text-center text-mut">Chưa có mã</p>}
      </div>
    </>
  );
}
