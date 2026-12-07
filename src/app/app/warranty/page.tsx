"use client";

import { CheckOutlined } from "@ant-design/icons";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import AppHeader from "@/components/mobile/app-header";
import { Box, KV, PrimaryBtn } from "@/components/mobile/ui";
import { brand, ME, products, warranties } from "@/lib/mock";

const DEMO = { name: "Nguyễn Thị Lan", phone: "0904555123", addr: "Xã Tả Thanh Oai, Thanh Trì, Hà Nội", prod: "Tôn màu G7" };
const EMPTY = { name: "", phone: "", addr: "", prod: "" };

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="mb-3 block">
      <span className="mb-1 block text-[13px] font-semibold text-mut">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs font-medium text-red-600">{error}</span>}
    </label>
  );
}
const inputCls = "w-full rounded-xl border border-line bg-white px-3 py-2.5 text-base outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100";

function Form() {
  const sp = useSearchParams();
  const router = useRouter();
  const [tab, setTab] = useState<"act" | "his" | "ok">("act");
  const [w, setW] = useState(sp.get("demo") ? DEMO : EMPTY);
  const [err, setErr] = useState<Record<string, string>>({});
  const p = products.find((x) => x.name === w.prod);

  const submit = () => {
    const e: Record<string, string> = {};
    if (!w.name.trim()) e.name = "Vui lòng nhập họ và tên";
    if (!/^0\d{9,10}$/.test(w.phone.trim())) e.phone = "Số điện thoại gồm 10–11 số, bắt đầu bằng 0";
    if (!w.addr.trim()) e.addr = "Vui lòng nhập địa chỉ";
    if (!w.prod) e.prod = "Vui lòng chọn loại sản phẩm";
    setErr(e);
    if (!Object.keys(e).length) setTab("ok");
  };

  if (tab === "ok")
    return (
      <>
        <AppHeader title="Kích hoạt thành công" />
        <div className="p-4">
          <Box className="text-center">
            <div className="bg-brand-gradient mx-auto mb-3 grid size-16 place-items-center rounded-full text-2xl text-white shadow-[var(--shadow-glow)]"><CheckOutlined /></div>
            <h3 className="text-lg font-bold">Đã kích hoạt bảo hành</h3>
            <p className="mt-1 text-sm text-mut">SMS đã gửi tới {w.phone} qua tổng đài</p>
            <div className="mt-4 rounded-2xl bg-slate-50 p-3.5 text-left text-[13px] leading-relaxed">
              Cảm ơn anh/chị đã sử dụng sản phẩm của {brand.name} vào ngày 02/12/2026. Sản phẩm “{w.prod}” được bảo hành {p?.fade ? `phai màu đến 02/12/${2026 + p.fade} và ` : ""}chống ăn mòn thủng đến 02/12/{2026 + (p?.rust ?? 0)}.
            </div>
            <PrimaryBtn className="mt-4" onClick={() => router.push("/app")}>Về trang chủ</PrimaryBtn>
          </Box>
        </div>
      </>
    );

  return (
    <>
      <AppHeader title="Kích hoạt bảo hành" />
      <div className="p-4">
        <div className="mb-4 grid grid-cols-2 rounded-2xl bg-slate-200/70 p-1 text-[13px] font-semibold">
          {(["act", "his"] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`rounded-xl py-2 ${tab === t ? "bg-white text-brand-700 shadow-sm" : "text-mut"}`}>
              {t === "act" ? "Kích hoạt" : "Lịch sử"}
            </button>
          ))}
        </div>
        {tab === "his" ? (
          <div className="space-y-3">
            {warranties.filter((x) => x.dealer === ME).map((x) => (
              <Box key={x.t}>
                <b>{x.buyer}</b> · {x.phone}
                <div className="mb-1 text-xs text-mut">{x.addr} · {x.t}</div>
                {x.items.map((i) => {
                  const pp = products.find((q) => q.name === i.prod)!;
                  const y = +i.d.slice(-4);
                  return <KV key={i.prod} k={i.prod} v={`${pp.fade ? `Phai màu đến ${y + pp.fade} · ` : ""}Ăn mòn đến ${y + pp.rust}`} />;
                })}
              </Box>
            ))}
          </div>
        ) : (
          <>
            <Box className="mb-3">
              <h4 className="mb-3 font-bold">Thông tin người mua</h4>
              <Field label="Họ và tên *" error={err.name}><input className={inputCls} value={w.name} maxLength={100} onChange={(e) => setW({ ...w, name: e.target.value })} /></Field>
              <Field label="Số điện thoại *" error={err.phone}><input className={inputCls} value={w.phone} inputMode="numeric" maxLength={11} onChange={(e) => setW({ ...w, phone: e.target.value })} /></Field>
              <Field label="Địa chỉ *" error={err.addr}><input className={inputCls} value={w.addr} onChange={(e) => setW({ ...w, addr: e.target.value })} /></Field>
            </Box>
            <Box className="mb-4">
              <h4 className="mb-3 font-bold">Thông tin sản phẩm</h4>
              <Field label="Loại sản phẩm *" error={err.prod}>
                <select className={inputCls} value={w.prod} onChange={(e) => setW({ ...w, prod: e.target.value })}>
                  <option value="">Chọn loại sản phẩm</option>
                  {products.map((x) => <option key={x.name}>{x.name}</option>)}
                </select>
              </Field>
              <KV k="Ngày kích hoạt" v="02/12/2026" />
              <KV k="Bảo hành phai màu" v={p ? (p.fade ? `đến 02/12/${2026 + p.fade}` : "Không áp dụng") : "—"} />
              <KV k="Bảo hành ăn mòn thủng" v={p ? `đến 02/12/${2026 + p.rust}` : "—"} />
            </Box>
            <PrimaryBtn onClick={submit}>Gửi thông tin</PrimaryBtn>
          </>
        )}
      </div>
    </>
  );
}

export default function Warranty() {
  return <Suspense><Form /></Suspense>;
}
