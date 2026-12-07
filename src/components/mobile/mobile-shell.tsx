"use client";

import {
  BellFilled,
  BellOutlined,
  HomeFilled,
  HomeOutlined,
  ScanOutlined,
  StarFilled,
  StarOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Segmented } from "antd";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/logo";
import ModeSwitch from "@/components/mode-switch";
import StatusTag from "@/components/status-tag";
import { dealer, notifs, scans } from "@/lib/mock";
import Sheet from "./sheet";

const TABS = ["/app", "/app/programs", "/app/notifications", "/app/account"];

const SCENARIOS: [string, string, string][] = [
  ["/app/scan/outer?code=12HKJ195", "Cuộn hợp lệ → cộng kg", "12HKJ195: hiện chúc mừng, cộng tích lũy"],
  ["/app/scan/outer?code=12HKJ240", "Cuộn đang tính cho C1", "12HKJ240: chuyển tích lũy C1 → C2"],
  ["/app/scan/outer?code=12HKJ201&far=1", "Quét ngoài cửa hàng", "Cảnh báo 1.350 m, tiếp tục thì không tính"],
  ["/app/scan/outer?code=12HKJ230", "Cuộn thiếu dữ liệu Bravo", "12HKJ230: báo lỗi, chưa tính lượt"],
  ["/app/scan/outer?code=12HKJ210", "Mã đại lý khác đã quét", "12HKJ210: vào báo cáo quét trùng"],
  ["/app/scan/outer?code=XK999", "Mã không tồn tại", "Không ghi nhận gì"],
  ["/app/scan/inner?code=12HKJ181", "Quét QR trong", "+điểm theo hạng, chứng nhận bảo hành"],
  ["/app/redeem/TLM-Q3", "Đổi quà mét tôn", "CT Q3 đã kết thúc, tổng quà ≤ 12.400 m"],
  ["/app/warranty?demo=1", "Kích hoạt bảo hành", "Form + tự tính hạn + SMS"],
  ["/app/notifications?tab=Trả thưởng", "Thông báo trừ tích lũy", "Cuộn công trình bị trừ sau khi đã cộng"],
];

function BottomNav({ onScan }: { onScan: () => void }) {
  const path = usePathname();
  const unread = notifs.filter((n) => !n.read).length;
  const item = (href: string, label: string, on: React.ReactNode, off: React.ReactNode, badge = 0) => {
    const active = path === href;
    return (
      <Link href={href} className={`relative flex flex-col items-center gap-0.5 py-1 text-[11px] font-semibold ${active ? "text-brand-600" : "text-slate-500"}`}>
        <span className="text-[20px] leading-none">{active ? on : off}</span>
        {label}
        {badge > 0 && <span className="absolute top-0 right-[22%] rounded-full bg-red-600 px-1.5 text-[10px] leading-4 text-white">{badge}</span>}
      </Link>
    );
  };
  return (
    <nav className="glass relative z-10 grid shrink-0 grid-cols-5 border-t border-line px-2 pt-1.5 pb-[max(14px,env(safe-area-inset-bottom))]">
      {item("/app", "Trang chủ", <HomeFilled />, <HomeOutlined />)}
      {item("/app/programs", "Chương trình", <StarFilled />, <StarOutlined />)}
      <button onClick={onScan} aria-label="Quét mã" className="flex justify-center">
        <span className="bg-brand-gradient -mt-6 grid size-14 place-items-center rounded-full border-4 border-white text-2xl text-white shadow-[var(--shadow-glow)]">
          <ScanOutlined />
        </span>
      </button>
      {item("/app/notifications", "Thông báo", <BellFilled />, <BellOutlined />, unread)}
      {item("/app/account", "Tài khoản", <UserOutlined />, <UserOutlined />)}
    </nav>
  );
}

function Screen({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const [pick, setPick] = useState(false);
  const showNav = TABS.includes(path);
  return (
    <div id="app-screen" className="relative flex h-full flex-col overflow-hidden bg-[#f4f7fd] text-ink">
      <div className="no-scrollbar flex-1 overflow-x-hidden overflow-y-auto">{children}</div>
      {showNav && <BottomNav onScan={() => setPick(true)} />}
      <Sheet open={pick} onClose={() => setPick(false)}>
        <h3 className="text-center text-lg font-bold">Chọn loại quét</h3>
        <p className="mt-1 mb-4 text-center text-sm text-mut">QR ngoài khi nhập hàng, QR trong khi bóc seal</p>
        <button className="bg-brand-gradient w-full rounded-2xl py-3.5 font-bold text-white shadow-[var(--shadow-glow)]" onClick={() => { setPick(false); router.push("/app/scan/outer"); }}>
          Quét mã bên ngoài
        </button>
        <button className="mt-2 w-full rounded-2xl bg-slate-100 py-3.5 font-bold text-ink" onClick={() => { setPick(false); router.push("/app/scan/inner"); }}>
          Quét mã bên trong
        </button>
      </Sheet>
    </div>
  );
}

function StatusBar() {
  const path = usePathname();
  const light = path === "/app" || path.startsWith("/app/scan") || path.startsWith("/app/nv");
  return (
    <div className={`pointer-events-none absolute inset-x-0 top-0 z-50 hidden h-12 items-center justify-between px-8 text-sm font-bold lg:flex ${light ? "text-white" : "text-ink"}`}>
      <span>9:41</span>
      <span className="h-7 w-28 rounded-full bg-slate-900" />
      <span className="tracking-tighter">●●● 5G ▮</span>
    </div>
  );
}

function SidePanel() {
  const path = usePathname();
  const router = useRouter();
  const role = path.startsWith("/app/register") ? "reg" : path.startsWith("/app/nv") ? "nv" : "c2";
  return (
    <div className="min-w-0 max-w-xl">
      <div className="mb-8 flex items-center justify-between gap-4">
        <Link href="/app" className="block w-fit"><Logo /></Link>
        <ModeSwitch />
      </div>
      <Segmented
        size="large"
        value={role}
        onChange={(v) => router.push(v === "reg" ? "/app/register" : v === "nv" ? "/app/nv" : "/app")}
        options={[
          { value: "c2", label: "Đại lý" },
          { value: "reg", label: "Đăng ký mới" },
          { value: "nv", label: "NV kinh doanh" },
        ]}
      />
      <h1 className="mt-6 text-3xl font-extrabold tracking-tight">
        {role === "c2" ? <>Web App cho <span className="text-gradient">đại lý</span></> : role === "nv" ? <>Web mobile cho <span className="text-gradient">NV kinh doanh</span></> : <>Đăng ký <span className="text-gradient">đại lý</span></>}
      </h1>
      <p className="mt-2 text-mut">
        {role === "c2"
          ? "Bấm một kịch bản bên dưới, hoặc thao tác ngay trong máy. Dữ liệu là mẫu."
          : role === "nv"
            ? "Đăng nhập bằng email, quét cuộn để xem cuộn đã bán cho đại lý cấp 1 nào."
            : "Đại lý tự đăng ký bằng SĐT, khai báo cửa hàng, chụp CCCD và mặt tiền, hệ thống lấy vị trí. Đăng ký vào hàng chờ; THP kiểm tra và duyệt trên CMS thì mới tạo đại lý và dùng được app."}
      </p>
      {role === "c2" && (
        <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {SCENARIOS.map(([href, t, d]) => (
            <Link key={href} href={href} className="group rounded-2xl border border-line bg-white p-3.5 transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-[var(--shadow-soft)]">
              <b className="block text-sm text-ink group-hover:text-brand-600">{t}</b>
              <span className="text-xs text-mut">{d}</span>
            </Link>
          ))}
        </div>
      )}
      <h4 className="mt-8 mb-2 text-sm font-bold">Nhật ký quét gần đây</h4>
      <div className="card-soft divide-y divide-line overflow-hidden">
        {scans.slice(0, 5).map((s) => (
          <div key={s.t + s.code + s.dealer} className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm">
            <span className="truncate"><b>{s.code}</b> · {dealer(s.dealer).store} · {s.kind}</span>
            <StatusTag s={s.result} />
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Link href="/cms/reports" className="rounded-xl border border-line bg-white px-4 py-2 text-sm font-semibold hover:border-brand-300">Mở báo cáo quét trong CMS</Link>
        <Link href="/cms/programs/TLKG-Q4" className="rounded-xl border border-line bg-white px-4 py-2 text-sm font-semibold hover:border-brand-300">Báo cáo tiền thưởng</Link>
      </div>
    </div>
  );
}

export default function MobileShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="lg:bg-mesh lg:min-h-dvh">
      <div className="lg:mx-auto lg:grid lg:max-w-[1280px] lg:grid-cols-[auto_minmax(0,1fr)] lg:items-start lg:gap-14 lg:px-10 lg:py-10">
        <div className="h-dvh lg:sticky lg:top-10 lg:h-auto lg:rounded-[52px] lg:bg-slate-900 lg:p-3 lg:shadow-[0_0_0_2px_#334155,0_30px_80px_-20px_rgba(15,53,119,.45)]">
          <div className="relative h-full lg:h-[812px] lg:w-[390px] lg:overflow-hidden lg:rounded-[40px]">
            <StatusBar />
            <Screen>{children}</Screen>
          </div>
        </div>
        <div className="hidden lg:block">
          <SidePanel />
        </div>
      </div>
    </div>
  );
}
