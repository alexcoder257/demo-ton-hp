"use client";

import { BellOutlined, CrownFilled, GiftOutlined, RightOutlined, SafetyCertificateOutlined, ScanOutlined } from "@ant-design/icons";
import Link from "next/link";
import { Box, SectionHead } from "@/components/mobile/ui";
import Photo from "@/components/photo";
import { brand, dealer, inTarget, kindName, ME, myAcc, news, nextTier, notifs, points, programImg, programs, tierOf } from "@/lib/mock";
import { dvn, fmt, vnd } from "@/lib/format";

const CoilIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
    <circle cx="10" cy="12" r="7" />
    <circle cx="10" cy="12" r="2.5" />
    <path d="M17 5h3v14h-3" />
  </svg>
);

const QA = [
  { href: "/app/scan/outer", label: "Quét mã ngoài", icon: <ScanOutlined />, c: "from-brand-600 to-brand-900" },
  { href: "/app/scan/inner", label: "Quét mã trong", icon: <CoilIcon />, c: "from-amber-700 to-orange-800" },
  { href: "/app/warranty", label: "Bảo hành", icon: <SafetyCertificateOutlined />, c: "from-emerald-600 to-teal-800" },
  { href: "/app/loyalty", label: "Đổi quà", icon: <GiftOutlined />, c: "from-indigo-600 to-indigo-800" },
];

export default function AppHome() {
  const t = tierOf(points.rank);
  const n = nextTier(points.rank);
  const r = myAcc(ME);
  const ps = programs.filter((p) => p.show && p.status !== "Bản nháp" && inTarget(p, ME));
  const unread = notifs.filter((x) => !x.read).length;

  return (
    <>
      <section className="bg-ocean safe-top relative overflow-hidden rounded-b-[32px] px-4 pb-12 text-white">
        <div className="pointer-events-none absolute -top-20 -right-16 size-64 rounded-full bg-cyan-300/25 blur-3xl" />
        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-full bg-white/20 text-lg font-extrabold">M</span>
            <div>
              <div className="text-xs text-white/90">Xin chào 👋</div>
              <div className="text-[17px] font-bold">{dealer(ME).store}</div>
            </div>
          </div>
          <Link href="/app/notifications" aria-label="Thông báo" className="relative grid size-10 place-items-center rounded-full bg-white/15 text-lg">
            <BellOutlined />
            {unread > 0 && <span className="absolute -top-0.5 -right-0.5 size-4 rounded-full bg-red-600 text-center text-[10px] leading-4 font-bold">{unread}</span>}
          </Link>
        </div>

        <Link href="/app/loyalty" className="ring-deco relative mt-5 block text-white overflow-hidden rounded-3xl border border-white/20 bg-white/12 p-4 backdrop-blur-md">
          <div className="flex items-center justify-between text-sm">
            <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-bold" style={{ background: `linear-gradient(90deg, ${t.from}, ${t.to})` }}>
              <CrownFilled /> Hạng {t.name}
            </span>
            <span className="text-xs text-white/90">{brand.display}</span>
          </div>
          <div className="mt-2 text-[30px] font-extrabold tracking-tight">
            {fmt(points.use)} <span className="text-base font-semibold text-white/90">điểm</span>
          </div>
          {n && (
            <>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/20">
                <div className="h-full rounded-full bg-gradient-to-r from-white to-cyan-200" style={{ width: `${((points.rank - t.min) / (n.min - t.min)) * 100}%` }} />
              </div>
              <div className="mt-1.5 text-xs text-white/90">Còn {fmt(n.min - points.rank)} điểm để lên hạng {n.name}</div>
            </>
          )}
        </Link>
      </section>

      <div className="px-4 pb-6">
        <div className="relative z-10 -mt-8 grid grid-cols-4 gap-2 rounded-3xl bg-white px-2 py-4 shadow-[0_12px_30px_-12px_rgba(14,52,115,.35)]">
          {QA.map((q) => (
            <Link key={q.href} href={q.href} className="flex flex-col items-center gap-1.5 text-center text-[11.5px] leading-tight font-semibold text-ink">
              <span className={`grid size-12 place-items-center rounded-2xl bg-gradient-to-br ${q.c} text-xl text-white shadow-md`}>{q.icon}</span>
              {q.label}
            </Link>
          ))}
        </div>

        <SectionHead title="Khuyến mãi nổi bật" action={<Link href="/app/programs">Tất cả</Link>} />
        <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-1 after:w-1 after:shrink-0 after:content-['']">
          {ps.map((p, i) => (
            <Link
              key={p.id}
              href={`/app/programs/${p.id}`}
              className="relative flex min-h-36 w-[82%] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-3xl p-4 text-white shadow-[var(--shadow-soft)]"
            >
              <Photo src={programImg(p.id)} sizes="320px" priority={i === 0} className={p.status === "Kết thúc" ? "grayscale" : ""} />
              {/* lớp phủ navy giữ chữ trắng ≥ 4.5:1 trên mọi ảnh */}
              <span className="absolute inset-0 bg-gradient-to-r from-[#0b2a5e]/95 via-[#0e3473]/85 to-[#0e3473]/40" />
              <span className="relative w-fit rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-semibold backdrop-blur">
                {kindName[p.kind]}{p.status === "Kết thúc" && " · Đã kết thúc"}
              </span>
              <b className="relative max-w-[85%] text-base leading-snug">{p.name}</b>
              <span className="relative text-xs text-white/90">{p.kind === "kg" ? `${vnd(p.price)}/kg · hạn quét ${dvn(p.deadline)}` : `Đến ${dvn(p.to)}`}</span>
            </Link>
          ))}
        </div>

        <SectionHead title="Tích lũy Q4 của bạn" action={<Link href="/app/programs/TLKG-Q4">Chi tiết</Link>} />
        <Box className="grid grid-cols-2 gap-3">
          <div>
            <div className="text-xs text-mut">Khối lượng</div>
            <div className="text-xl font-extrabold">{fmt(r.kg)} kg</div>
          </div>
          <div>
            <div className="text-xs text-mut">Thưởng dự kiến</div>
            <div className="text-gradient text-xl font-extrabold">{vnd(r.money)}</div>
          </div>
          <Link href="/app/codes" className="col-span-2 flex items-center justify-between rounded-xl bg-brand-50 px-3 py-2 text-[13px] font-semibold text-brand-700">
            {r.n} mã đã ghi nhận <RightOutlined />
          </Link>
        </Box>

        <SectionHead title="Tin tức" action={<Link href="/app/news">Tất cả</Link>} />
        <div className="grid grid-cols-2 gap-3">
          {news.map((x) => (
            <Link key={x.id} href={`/app/news/${x.id}`} className="overflow-hidden rounded-2xl bg-white shadow-[var(--shadow-soft)]">
              <div className="relative h-24"><Photo src={x.img} alt={x.title} sizes="180px" /></div>
              <div className="p-2.5 text-[12.5px] leading-snug font-semibold text-ink">{x.title}</div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
