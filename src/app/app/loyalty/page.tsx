"use client";

import { CrownFilled, GiftOutlined } from "@ant-design/icons";
import { App } from "antd";
import Link from "next/link";
import { useState } from "react";
import AppHeader from "@/components/mobile/app-header";
import Sheet from "@/components/mobile/sheet";
import { Box, Chip, GhostBtn, PrimaryBtn, SectionHead } from "@/components/mobile/ui";
import { brand, nextTier, points, rewards, tierOf, tiers } from "@/lib/mock";
import { fmt } from "@/lib/format";

export default function Loyalty() {
  const { message } = App.useApp();
  const [use, setUse] = useState(points.use);
  const [pick, setPick] = useState<(typeof rewards)[number] | null>(null);
  const t = tierOf(points.rank);
  const n = nextTier(points.rank);
  return (
    <>
      <AppHeader title="Thành viên" />
      <div className="p-4">
        <div className="ring-deco relative overflow-hidden rounded-3xl p-5 text-white shadow-[var(--shadow-glow)]" style={{ background: `linear-gradient(135deg, ${t.from}, ${t.to} 60%, #0f3577)` }}>
          <div className="flex items-center justify-between text-sm"><span className="flex items-center gap-1.5 font-bold"><CrownFilled /> Hạng {t.name}</span><span className="text-white/90">{brand.display}</span></div>
          <div className="mt-3 text-4xl font-extrabold">{fmt(use)}</div>
          <div className="text-sm text-white/90">điểm khả dụng · xét hạng {fmt(points.rank)}</div>
          {n && <div className="mt-2 text-xs text-white/90">Còn {fmt(n.min - points.rank)} điểm để lên {n.name}</div>}
        </div>
        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
          <Link href="/app/gifts"><Chip>Quà của tôi</Chip></Link>
          <Link href="/app/points"><Chip>Lịch sử điểm</Chip></Link>
        </div>

        <SectionHead title="Hạng thành viên" />
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4">
          {tiers.map((x) => (
            <div key={x.name} className={`w-36 shrink-0 rounded-2xl p-3 text-white ${x.name === t.name ? "ring-2 ring-brand-500 ring-offset-2" : "opacity-80"}`} style={{ background: `linear-gradient(135deg, ${x.from}, ${x.to})` }}>
              <b className="text-sm">{x.name}</b>
              <div className="text-[11px] text-white/90">Từ {fmt(x.min)} điểm</div>
              <div className="mt-2 text-[11px] leading-snug">{x.ben}</div>
            </div>
          ))}
        </div>

        <SectionHead title="Đổi điểm lấy quà" />
        <div className="space-y-2">
          {rewards.map((r) => (
            <Box key={r.id} className="flex items-center gap-3 !p-3">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-amber-600 to-orange-700 text-xl text-white"><GiftOutlined /></span>
              <span className="min-w-0 flex-1">
                <b className="block text-sm">{r.name}</b>
                <span className="text-xs text-mut">{fmt(r.pts)} điểm · còn {r.left}</span>
              </span>
              <button disabled={use < r.pts} onClick={() => setPick(r)} className="bg-brand-gradient rounded-full px-4 py-1.5 text-[13px] font-bold text-white disabled:opacity-30">Đổi</button>
            </Box>
          ))}
        </div>
      </div>
      <Sheet open={!!pick} onClose={() => setPick(null)}>
        {pick && (
          <>
            <h3 className="text-center text-lg font-bold">Đổi {pick.name}?</h3>
            <p className="mt-1 mb-4 text-center text-sm text-mut">Trừ {fmt(pick.pts)} điểm. Điểm còn lại {fmt(use - pick.pts)}.</p>
            <PrimaryBtn onClick={() => { setUse((u) => u - pick.pts); setPick(null); message.success("Đổi quà thành công"); }}>Xác nhận đổi</PrimaryBtn>
            <GhostBtn className="mt-2" onClick={() => setPick(null)}>Huỷ</GhostBtn>
          </>
        )}
      </Sheet>
    </>
  );
}
