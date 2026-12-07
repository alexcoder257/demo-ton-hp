"use client";

import { App } from "antd";
import { useState } from "react";
import AppHeader from "@/components/mobile/app-header";
import StatusTag from "@/components/status-tag";
import { Box, PrimaryBtn } from "@/components/mobile/ui";
import { gifts as seed, ME, type GiftStatus } from "@/lib/mock";

const MAP: Record<string, GiftStatus[]> = { "Quà của tôi": ["Mới"], "Đang giao": ["Chờ giao", "Đã giao"], "Đã nhận": ["Hoàn thành"] };

export default function Gifts() {
  const { message } = App.useApp();
  const [f, setF] = useState("Quà của tôi");
  const [rows, setRows] = useState(seed);
  const set = (id: string, status: GiftStatus, msg: string) => {
    setRows((r) => r.map((g) => (g.id === id ? { ...g, status } : g)));
    message.success(msg);
  };
  const list = rows.filter((g) => g.dealer === ME && MAP[f].includes(g.status));
  return (
    <>
      <AppHeader title="Quà của tôi" />
      <div className="p-4">
        <div className="mb-4 grid grid-cols-3 rounded-2xl bg-slate-200/70 p-1 text-[13px] font-semibold">
          {Object.keys(MAP).map((x) => (
            <button key={x} onClick={() => setF(x)} className={`rounded-xl py-2 ${f === x ? "bg-white text-brand-700 shadow-sm" : "text-mut"}`}>{x}</button>
          ))}
        </div>
        <div className="space-y-3">
          {list.map((g) => (
            <Box key={g.id}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <b>{g.item}</b> × {g.qty}
                  <div className="text-xs text-mut">{g.prog} · {g.t}</div>
                </div>
                <StatusTag s={g.status} />
              </div>
              {g.status === "Mới" && <PrimaryBtn className="mt-3 !py-2.5" onClick={() => set(g.id, "Chờ giao", "Đã gửi yêu cầu lấy quà")}>Yêu cầu lấy quà</PrimaryBtn>}
              {g.status === "Chờ giao" && <p className="mt-2 text-xs text-amber-700">Chờ THP giao quà</p>}
              {g.status === "Đã giao" && <PrimaryBtn className="mt-3 !py-2.5" onClick={() => set(g.id, "Hoàn thành", "Cảm ơn bạn đã xác nhận")}>Xác nhận đã nhận quà</PrimaryBtn>}
            </Box>
          ))}
          {!list.length && <p className="py-10 text-center text-mut">Chưa có quà</p>}
        </div>
      </div>
    </>
  );
}
