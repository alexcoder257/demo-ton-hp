"use client";

import { PhoneFilled } from "@ant-design/icons";
import { Collapse } from "antd";
import AppHeader from "@/components/mobile/app-header";
import { SectionHead } from "@/components/mobile/ui";
import { brand, faq } from "@/lib/mock";

export default function Support() {
  return (
    <>
      <AppHeader title="Trung tâm hỗ trợ" />
      <div className="p-4">
        <div className="bg-ocean ring-deco relative flex items-center justify-between overflow-hidden rounded-3xl p-4 text-white">
          <div>
            <div className="text-xs text-white/90">Hotline miễn phí</div>
            <b className="text-xl">{brand.hotline}</b>
          </div>
          <a href={`tel:${brand.hotline.replace(/\s/g, "")}`} className="relative z-10 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-brand-700">
            <PhoneFilled /> Gọi
          </a>
        </div>
        {faq.map((g) => (
          <div key={g.g}>
            <SectionHead title={g.g} />
            <div className="overflow-hidden rounded-2xl bg-white shadow-[var(--shadow-soft)]">
              <Collapse ghost expandIconPlacement="end" items={g.items.map(([q, a], i) => ({ key: i, label: <b className="text-sm">{q}</b>, children: <p className="text-[13px] text-mut">{a}</p> }))} />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
