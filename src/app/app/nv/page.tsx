"use client";

import { CheckOutlined, CloseOutlined, LogoutOutlined, PictureOutlined } from "@ant-design/icons";
import { useState } from "react";
import { LogoMark } from "@/components/logo";
import Sheet from "@/components/mobile/sheet";
import { GhostBtn, KV, PrimaryBtn, SectionHead } from "@/components/mobile/ui";
import StatusTag from "@/components/status-tag";
import { coilOf, dealer } from "@/lib/mock";
import { dvn, fmt } from "@/lib/format";

const SAMPLES = ["12HKJ181", "12HKJ195", "12HKJ240", "12HKJ230", "XK999"];
const inputCls = "w-full rounded-xl border border-line bg-white px-3 py-3 text-base outline-none focus:border-brand-400";

export default function NvApp() {
  const [logged, setLogged] = useState(false);
  const [hist, setHist] = useState<{ code: string; t: string; ok: boolean }[]>([]);
  const [last, setLast] = useState<string | null>(null);
  const c = last ? coilOf(last) : undefined;

  if (!logged)
    return (
      <div className="bg-brand-gradient-soft min-h-full px-5 pb-10">
        <div className="safe-top" />
        <div className="mx-auto mt-14 mb-4 w-fit"><LogoMark size={64} /></div>
        <h2 className="text-center text-2xl font-extrabold">Đăng nhập nhân viên</h2>
        <p className="mt-1 mb-6 text-center text-sm text-mut">Tài khoản do quản trị cấp, có quyền quét QR</p>
        <label className="mb-3 block"><span className="mb-1 block text-[13px] font-semibold text-mut">Email</span><input className={inputCls} defaultValue="nvkd01@demo.vn" /></label>
        <label className="mb-5 block"><span className="mb-1 block text-[13px] font-semibold text-mut">Mật khẩu</span><input className={inputCls} type="password" defaultValue="12345678" /></label>
        <PrimaryBtn onClick={() => setLogged(true)}>Đăng nhập</PrimaryBtn>
      </div>
    );

  const scan = (code: string) => {
    setLast(code);
    setHist((h) => [{ code, t: `10:${String(30 + h.length).padStart(2, "0")} 02/12/2026`, ok: !!coilOf(code) }, ...h]);
  };

  return (
    <div className="min-h-full bg-slate-950">
      <div className="safe-top flex items-center justify-between px-4 pb-3 text-white">
        <h1 className="text-[17px] font-bold">NVKD · Quét cuộn tôn</h1>
        <button onClick={() => setLogged(false)} className="flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold"><LogoutOutlined /> Đăng xuất</button>
      </div>
      <div className="relative grid h-64 place-items-center bg-[radial-gradient(circle_at_50%_45%,#24508f,#0b1626_70%)]">
        <div className="relative size-44 rounded-3xl border-4 border-white/85"><div className="laser" /></div>
        <p className="absolute bottom-3 text-[13px] text-white/90">Web mobile · không cần cài app</p>
      </div>
      <div className="min-h-[420px] rounded-t-[28px] bg-[#f4f7fd] px-4 pt-5 pb-8">
        <label className="mb-4 flex cursor-pointer items-center gap-3 rounded-2xl border border-line bg-white p-3 transition active:scale-[.98]">
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(e) => {
              if (!e.target.files?.length) return;
              e.target.value = "";
              setTimeout(() => scan("12HKJ195"), 600);
            }}
          />
          <span className="grid size-10 place-items-center rounded-xl bg-brand-50 text-lg text-brand-700"><PictureOutlined /></span>
          <span>
            <b className="block text-sm">Không quét được? Tải ảnh tem</b>
            <span className="text-xs text-mut">Đọc mã QR từ ảnh chụp trong máy</span>
          </span>
        </label>
        <p className="mb-2 text-[12.5px] text-mut">Chạm tem mẫu:</p>
        <div className="flex flex-wrap gap-2">
          {SAMPLES.map((x) => (
            <button key={x} onClick={() => scan(x)} className="rounded-full border border-line bg-white px-3.5 py-1.5 text-[13px] font-semibold">{x}</button>
          ))}
        </div>
        <SectionHead title="Lịch sử quét" />
        <div className="space-y-2">
          {hist.map((h) => (
            <div key={h.t} className="flex items-center justify-between rounded-2xl bg-white p-3 shadow-[var(--shadow-soft)]">
              <span><b className="block text-sm">{h.code}</b><span className="text-xs text-mut">{h.t}</span></span>
              {h.ok ? <StatusTag s="Thành công" label="Hợp lệ" /> : <StatusTag s="Thất bại" label="Không hợp lệ" />}
            </div>
          ))}
          {!hist.length && <p className="text-[13px] text-mut">Chưa quét cuộn nào</p>}
        </div>
      </div>
      <Sheet open={!!last} onClose={() => setLast(null)}>
        {c ? (
          <>
            <div className="bg-brand-gradient mx-auto mb-3 grid size-16 place-items-center rounded-full text-2xl text-white"><CheckOutlined /></div>
            <h3 className="mb-3 text-center text-lg font-bold">Mã hợp lệ</h3>
            <div className="rounded-2xl bg-slate-50 px-4 py-1">
              <KV k="Mã cuộn" v={c.code} />
              <KV k="Sản phẩm" v={c.name} />
              <KV k="Màu · quy cách" v={`${c.color} · ${c.spec}`} />
              <KV k="Khối lượng" v={`${fmt(c.kg)} kg · ${fmt(c.m)} m`} />
              <KV k="Ngày bán" v={dvn(c.sold)} />
              <KV k="Đã bán cho đại lý cấp 1" v={dealer(c.c1).store} />
              <KV k="Quét ngoài" v={c.outer ? dealer(c.outer.by).store : "Chưa quét"} />
              <KV k="Quét trong" v={c.inner ? dealer(c.inner.by).store : "Chưa quét"} />
            </div>
          </>
        ) : (
          <>
            <div className="mx-auto mb-3 grid size-16 place-items-center rounded-full bg-red-50 text-2xl text-red-600"><CloseOutlined /></div>
            <h3 className="text-center text-lg font-bold">Mã không hợp lệ</h3>
            <p className="mt-1 text-center text-sm text-mut">Mã cuộn tôn không có trên hệ thống.</p>
          </>
        )}
        <GhostBtn className="mt-4" onClick={() => setLast(null)}>Đóng</GhostBtn>
      </Sheet>
    </div>
  );
}
