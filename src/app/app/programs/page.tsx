"use client";

import { StarFilled } from "@ant-design/icons";
import Link from "next/link";
import AppHeader from "@/components/mobile/app-header";
import StatusTag from "@/components/status-tag";
import { inTarget, kindName, ME, programs } from "@/lib/mock";
import { dvn } from "@/lib/format";

const CoilIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
    <circle cx="10" cy="12" r="7" />
    <circle cx="10" cy="12" r="2.5" />
    <path d="M17 5h3v14h-3" />
  </svg>
);

export default function AppPrograms() {
  const list = programs.filter((p) => p.show && p.status !== "Bản nháp" && inTarget(p, ME));
  return (
    <>
      <AppHeader title="Chương trình" back={false} />
      <div className="space-y-3 p-4">
        {list.map((p) => {
          const reg = p.kind !== "met" || p.registered?.includes(ME);
          return (
            <Link key={p.id} href={`/app/programs/${p.id}`} className="flex items-center gap-3 rounded-2xl bg-white p-3.5 shadow-[var(--shadow-soft)]">
              <span className={`grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br text-xl text-white ${p.kind === "kg" ? "from-brand-600 to-brand-900" : "from-cyan-700 to-brand-800"}`}>
                {p.kind === "kg" ? <CoilIcon /> : <StarFilled />}
              </span>
              <span className="min-w-0 flex-1">
                <b className="block truncate text-sm">{p.name}</b>
                <span className="text-xs text-mut">{kindName[p.kind]} · {dvn(p.from)} – {dvn(p.to)}</span>
              </span>
              {p.status === "Kết thúc" ? <StatusTag s="Kết thúc" label="Đổi quà" /> : reg ? <StatusTag s="Thành công" label="Đang tham gia" /> : <StatusTag s="Chờ duyệt" label="Chưa đăng ký" />}
            </Link>
          );
        })}
      </div>
    </>
  );
}
