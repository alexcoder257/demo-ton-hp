"use client";

import { App } from "antd";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import AppHeader from "@/components/mobile/app-header";
import StatusTag from "@/components/status-tag";
import { Box, KV, PrimaryBtn, SectionHead } from "@/components/mobile/ui";
import Photo from "@/components/photo";
import { acc, ME, myAcc, myMeters, prog, programImg, type Program } from "@/lib/mock";
import { dvn, fmt, vnd } from "@/lib/format";

function Hero({ p, children }: { p: Program; children?: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden px-5 pt-6 pb-10 text-white">
      <Photo src={programImg(p.id)} sizes="420px" priority className={p.status === "Kết thúc" ? "grayscale" : ""} />
      {/* lớp phủ navy giữ chữ trắng ≥ 4.5:1 */}
      <span className="absolute inset-0 bg-gradient-to-t from-[#0b2a5e] via-[#0e3473]/90 to-[#0e3473]/60" />
      <div className="relative">{children}</div>
    </div>
  );
}

function KgProgram({ p }: { p: Program }) {
  const router = useRouter();
  const r = myAcc(ME);
  const mine = acc.filter((a) => a.dealer === ME);
  return (
    <>
      <Hero p={p}>
        <div className="text-sm text-white/90">Đơn giá thưởng</div>
        <div className="text-3xl font-extrabold">{vnd(p.price)}<span className="text-base font-semibold text-white/90"> / kg</span></div>
        <div className="mt-1 text-sm text-white/90">Tôn màu G7 · Đỏ đậm, Xanh ngọc</div>
      </Hero>
      <div className="-mt-5 space-y-3 px-4 pb-6">
        <Box className="relative">
          <div className="grid grid-cols-3 gap-2 text-center">
            <div><b className="text-xl">{r.n}</b><div className="text-xs text-mut">mã</div></div>
            <div><b className="text-xl">{fmt(r.kg)}</b><div className="text-xs text-mut">kg</div></div>
            <div><b className="text-gradient text-xl">{fmt(r.money)}</b><div className="text-xs text-mut">đồng dự kiến</div></div>
          </div>
        </Box>
        <Box>
          <KV k="Thời gian tích lũy" v={`${dvn(p.from)} – ${dvn(p.to)}`} />
          <KV k="Hạn chót quét mã" v={dvn(p.deadline)} />
          <KV k="Đơn giá thưởng" v={`${vnd(p.price)}/kg`} />
          <KV k="Sản phẩm" v={Object.values(p.attrs ?? {}).flat().join(", ")} />
        </Box>
        <SectionHead title="Mã gần nhất" action={<Link href="/app/codes">Xem tất cả</Link>} />
        <Box className="!py-1">
          {mine.slice(0, 4).map((a) => (
            <KV key={a.code} k={`${a.code} · ${a.t.slice(-10)}`} v={`${a.status === "Đã tích lũy" ? "+" : "−"}${fmt(a.kg)} kg`} vClass={a.status === "Đã tích lũy" ? "text-emerald-700" : "text-red-600"} />
          ))}
        </Box>
        <p className="rounded-2xl bg-brand-50 p-3.5 text-[13px] leading-relaxed text-brand-900">
          Quét mã QR ngoài cuộn khi nhập hàng. Cuộn hợp lệ là cuộn bán trong kỳ, đúng loại và màu, không bán cho công trình, quét trong bán kính {fmt(p.dist)} m quanh cửa hàng. Tiền thưởng chi trả sau hạn chót quét mã.
        </p>
        <PrimaryBtn onClick={() => router.push("/app/scan/outer")}>Quét mã ngay</PrimaryBtn>
      </div>
    </>
  );
}

function MetProgram({ p }: { p: Program }) {
  const { message } = App.useApp();
  const router = useRouter();
  const ended = p.status === "Kết thúc";
  const [reg, setReg] = useState(!!p.registered?.includes(ME));
  const v = ended ? p.result ?? 0 : myMeters(ME);
  const T = p.tiers!.map((t) => t.m);
  const nx = T.find((m) => m > v);
  const max = T[T.length - 1];

  return (
    <>
      <Hero p={p}>
        <div className="flex items-start justify-between gap-3">
          <b className="text-xl leading-snug">{p.name}</b>
          {reg ? <StatusTag s="Thành công" label="Đã đăng ký" /> : <StatusTag s="Chờ duyệt" label="Chưa đăng ký" />}
        </div>
        {reg && (
          <div className="mt-4">
            <div className="text-sm text-white/90">Tiến độ hiện tại</div>
            <div className="text-3xl font-extrabold">{fmt(v)} m</div>
          </div>
        )}
      </Hero>
      <div className="-mt-5 space-y-3 px-4 pb-6">
        {reg && (
          <Box className="relative">
            <div className="flex justify-between text-xs font-semibold text-mut">
              <span>Mức tiếp theo</span>
              <span className="text-ink">{nx ? `${fmt(nx)} m` : "Đã đạt mức cao nhất"}</span>
            </div>
            <div className="relative mt-3 mb-2 h-2.5 rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-gradient-to-r from-brand-500 to-cyan-brand" style={{ width: `${Math.min(100, (v / max) * 100)}%` }} />
              {T.map((m) => (
                <span key={m} className={`absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white ${v >= m ? "bg-brand-600" : "bg-slate-300"}`} style={{ left: `${(m / max) * 100}%` }} />
              ))}
            </div>
            <div className="relative h-4 text-[11px] font-semibold text-mut">
              {T.map((m) => (
                <span key={m} className="absolute -translate-x-full" style={{ left: `${(m / max) * 100}%` }}>{fmt(m)}</span>
              ))}
            </div>
          </Box>
        )}
        <SectionHead title="Các mức tích lũy" />
        <div className="space-y-2">
          {p.tiers!.map((t, i) => (
            <div key={t.m} className={`flex items-center gap-3 rounded-2xl p-3 ${v >= t.m ? "bg-brand-gradient text-white" : "bg-white shadow-[var(--shadow-soft)]"}`}>
              <span className={`grid size-10 place-items-center rounded-xl text-sm font-extrabold ${v >= t.m ? "bg-white/20" : "bg-brand-50 text-brand-600"}`}>{i + 1}</span>
              <span className="min-w-0 flex-1">
                <b className="block text-sm">{t.qty} × {t.gift}</b>
                <span className={`text-xs ${v >= t.m ? "text-white/90" : "text-mut"}`}>Đạt {fmt(t.m)} m tôn</span>
              </span>
              {v >= t.m && <span className="text-xs font-bold">ĐÃ ĐẠT</span>}
            </div>
          ))}
        </div>
        <p className="rounded-2xl bg-brand-50 p-3.5 text-[13px] leading-relaxed text-brand-900">
          Thời gian đăng ký {p.reg}. Mỗi mã QR chỉ ghi nhận cho đại lý quét thành công đầu tiên. Cuộn bán cho công trình không được tính.
        </p>
        {!reg && !ended ? (
          <PrimaryBtn onClick={() => { setReg(true); message.success("Đăng ký thành công"); }}>Đăng ký ngay</PrimaryBtn>
        ) : (
          <>
            <PrimaryBtn disabled={!ended} onClick={() => router.push(`/app/redeem/${p.id}`)}>Đổi quà ngay</PrimaryBtn>
            {!ended && <p className="text-center text-xs text-mut">Mở khi chương trình kết thúc</p>}
          </>
        )}
      </div>
    </>
  );
}

export default function AppProgram() {
  const { id } = useParams<{ id: string }>();
  const p = prog(id);
  if (!p) return <><AppHeader title="Chương trình" /><p className="p-6 text-center text-mut">Không tìm thấy chương trình</p></>;
  return (
    <>
      <AppHeader title={p.name} />
      {p.kind === "kg" ? (
        <KgProgram p={p} />
      ) : p.kind === "met" ? (
        <MetProgram p={p} />
      ) : (
        <div className="p-4"><Box><KV k="Điểm mỗi lượt quét trong" v={p.pts} /><KV k="Trần điểm" v={p.cap} /></Box></div>
      )}
    </>
  );
}
