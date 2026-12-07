"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import AppHeader from "@/components/mobile/app-header";
import { Chip } from "@/components/mobile/ui";
import { notifOrder, notifs as seed } from "@/lib/mock";

function List() {
  const sp = useSearchParams();
  const [tab, setTab] = useState<string>(sp.get("tab") ?? notifOrder[0]);
  const [rows, setRows] = useState(seed);
  return (
    <>
      <AppHeader title="Thông báo" back={false} />
      <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 pt-4">
        {notifOrder.map((t) => {
          const c = rows.filter((n) => n.type === t && !n.read).length;
          return <Chip key={t} on={tab === t} onClick={() => setTab(t)}>{t}{c ? ` (${c})` : ""}</Chip>;
        })}
      </div>
      <div className="space-y-2 p-4">
        {rows.filter((n) => n.type === tab).map((n) => (
          <button
            key={n.id}
            onClick={() => setRows((r) => r.map((x) => (x.id === n.id ? { ...x, read: true } : x)))}
            className={`flex w-full gap-3 rounded-2xl p-3.5 text-left transition ${n.read ? "bg-white" : "bg-brand-50 ring-1 ring-brand-100"}`}
          >
            <span className="min-w-0 flex-1">
              <b className="block text-sm">{n.title}</b>
              <span className="mt-0.5 block text-[13px] leading-snug text-mut">{n.body}</span>
              <span className="mt-1 block text-[11.5px] text-slate-500">{n.t}</span>
            </span>
            {!n.read && <span className="mt-1.5 size-2.5 shrink-0 rounded-full bg-brand-500" />}
          </button>
        ))}
        {!rows.some((n) => n.type === tab) && <p className="py-10 text-center text-mut">Không có thông báo</p>}
      </div>
    </>
  );
}

export default function Notifications() {
  return <Suspense><List /></Suspense>;
}
