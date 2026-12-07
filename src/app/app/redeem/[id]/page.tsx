"use client";

import { GiftOutlined, MinusOutlined, PlusOutlined } from "@ant-design/icons";
import { App } from "antd";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import AppHeader from "@/components/mobile/app-header";
import { Box, KV, PrimaryBtn } from "@/components/mobile/ui";
import { prog } from "@/lib/mock";
import { fmt } from "@/lib/format";

export default function Redeem() {
  const { id } = useParams<{ id: string }>();
  const p = prog(id)!;
  const router = useRouter();
  const { message } = App.useApp();
  const [q, setQ] = useState<Record<number, number>>({});
  const total = p.result ?? 0;
  const used = (p.tiers ?? []).reduce((s, t, i) => s + (q[i] ?? 0) * t.m, 0);
  const over = used > total;
  const step = (i: number, d: number) => setQ((x) => ({ ...x, [i]: Math.max(0, (x[i] ?? 0) + d) }));

  return (
    <>
      <AppHeader title="Đổi quà" />
      <div className="space-y-3 p-4">
        <Box>
          <KV k="Chương trình" v={p.name} />
          <KV k="Kết quả tích lũy" v={`${fmt(total)} m`} />
          <KV k="Đã chọn / tích lũy" v={`${fmt(used)} / ${fmt(total)} m`} vClass={over ? "text-red-600" : "text-emerald-700"} />
          <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100">
            <div className={`h-full rounded-full ${over ? "bg-red-600" : "bg-gradient-to-r from-brand-500 to-cyan-brand"}`} style={{ width: `${Math.min(100, (used / total) * 100)}%` }} />
          </div>
        </Box>
        {p.tiers?.map((t, i) => (
          <div key={t.m} className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-[var(--shadow-soft)]">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-indigo-600 to-brand-800 text-xl text-white"><GiftOutlined /></span>
            <span className="min-w-0 flex-1">
              <b className="block text-sm">{t.gift}</b>
              <span className="text-xs text-mut">Quy đổi {fmt(t.m)} m</span>
            </span>
            <span className="flex items-center gap-2">
              <button aria-label="Giảm" onClick={() => step(i, -1)} className="grid size-8 place-items-center rounded-lg border border-line"><MinusOutlined /></button>
              <b className="w-4 text-center">{q[i] ?? 0}</b>
              <button aria-label="Tăng" onClick={() => step(i, 1)} className="grid size-8 place-items-center rounded-lg border border-line"><PlusOutlined /></button>
            </span>
          </div>
        ))}
        <p className="text-xs text-mut">Chỉ gửi được khi tổng giá trị quà ≤ kết quả tích lũy.</p>
        <PrimaryBtn disabled={!used || over} onClick={() => { message.success("Đã gửi yêu cầu nhận quà"); router.push("/app/gifts"); }}>
          Gửi yêu cầu nhận quà
        </PrimaryBtn>
      </div>
    </>
  );
}
