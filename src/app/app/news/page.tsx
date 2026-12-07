"use client";

import Link from "next/link";
import { useState } from "react";
import AppHeader from "@/components/mobile/app-header";
import { Chip } from "@/components/mobile/ui";
import Photo from "@/components/photo";
import { news } from "@/lib/mock";

export default function News() {
  const [c, setC] = useState("Tất cả");
  return (
    <>
      <AppHeader title="Tin tức" />
      <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 pt-4">
        {["Tất cả", "Sản phẩm", "Khuyến mãi", "Sự kiện"].map((x) => <Chip key={x} on={c === x} onClick={() => setC(x)}>{x}</Chip>)}
      </div>
      <div className="space-y-3 p-4">
        {news.filter((n) => c === "Tất cả" || n.cat === c).map((n) => (
          <Link key={n.id} href={`/app/news/${n.id}`} className="flex gap-3 rounded-2xl bg-white p-3 shadow-[var(--shadow-soft)]">
            <span className="relative size-16 shrink-0 overflow-hidden rounded-xl"><Photo src={n.img} sizes="64px" /></span>
            <span className="min-w-0">
              <b className="line-clamp-2 text-sm text-ink">{n.title}</b>
              <span className="text-xs text-mut">{n.cat} · {n.t}</span>
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
