"use client";

import {
  AppstoreOutlined,
  BarChartOutlined,
  BellOutlined,
  CloudDownloadOutlined,
  CrownOutlined,
  DashboardOutlined,
  FileTextOutlined,
  GiftOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  NotificationOutlined,
  QrcodeOutlined,
  QuestionCircleOutlined,
  SafetyCertificateOutlined,
  SearchOutlined,
  ShopOutlined,
  StopOutlined,
  TagsOutlined,
  TeamOutlined,
  TrophyOutlined,
  UserAddOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Avatar, Badge, Button, Drawer, Dropdown, Grid, Input, Menu, type MenuProps } from "antd";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/logo";
import ModeSwitch from "@/components/mode-switch";
import { gifts, programs, registrations } from "@/lib/mock";

const count = (n: number) =>
  n ? (
    <span className="ml-auto min-w-5 rounded-full bg-cyan-300 px-1.5 text-center text-[11px] leading-5 font-bold text-[#0b2a5b]">{n}</span>
  ) : null;

const label = (href: string, text: string, n = 0) => (
  <Link href={href} className="flex items-center gap-2">
    <span className="truncate">{text}</span>
    {count(n)}
  </Link>
);

const NAV: MenuProps["items"] = [
  {
    type: "group",
    label: "Vận hành",
    children: [
      { key: "/cms", icon: <DashboardOutlined />, label: label("/cms", "Tổng quan") },
      {
        key: "/cms/members",
        icon: <UserAddOutlined />,
        label: label("/cms/members", "Duyệt đăng ký", registrations.length),
      },
      { key: "/cms/dealers", icon: <ShopOutlined />, label: label("/cms/dealers", "Đại lý") },
      { key: "/cms/groups", icon: <TeamOutlined />, label: label("/cms/groups", "Nhóm khách hàng") },
    ],
  },
  {
    type: "group",
    label: "Sản phẩm",
    children: [
      { key: "/cms/coils", icon: <AppstoreOutlined />, label: label("/cms/coils", "Mã cuộn tôn (Bravo)") },
      { key: "/cms/excluded", icon: <StopOutlined />, label: label("/cms/excluded", "Cuộn không ghi nhận") },
    ],
  },
  {
    type: "group",
    label: "Trade marketing",
    children: [
      {
        key: "/cms/programs",
        icon: <TrophyOutlined />,
        label: label("/cms/programs", "Chương trình", programs.filter((p) => p.status === "Bản nháp").length),
      },
      { key: "/cms/loyalty", icon: <CrownOutlined />, label: label("/cms/loyalty", "Loyalty & hạng") },
      {
        key: "/cms/gifts",
        icon: <GiftOutlined />,
        label: label("/cms/gifts", "Giao quà", gifts.filter((g) => g.status === "Chờ giao").length),
      },
    ],
  },
  {
    type: "group",
    label: "Bảo hành",
    children: [{ key: "/cms/warranty", icon: <SafetyCertificateOutlined />, label: label("/cms/warranty", "Kích hoạt bảo hành") }],
  },
  {
    type: "group",
    label: "Báo cáo",
    children: [
      { key: "/cms/reports", icon: <BarChartOutlined />, label: label("/cms/reports", "Báo cáo quét mã") },
      { key: "/cms/exports", icon: <CloudDownloadOutlined />, label: label("/cms/exports", "Lịch sử xuất dữ liệu") },
    ],
  },
  {
    type: "group",
    label: "Nội dung",
    children: [
      { key: "/cms/notify", icon: <NotificationOutlined />, label: label("/cms/notify", "Thông báo") },
      { key: "/cms/news", icon: <FileTextOutlined />, label: label("/cms/news", "Tin tức") },
      { key: "/cms/faq", icon: <QuestionCircleOutlined />, label: label("/cms/faq", "Trung tâm hỗ trợ") },
      { key: "/cms/brand", icon: <TagsOutlined />, label: label("/cms/brand", "Thương hiệu") },
    ],
  },
  {
    type: "group",
    label: "Hệ thống",
    children: [
      { key: "/cms/users", icon: <UserOutlined />, label: label("/cms/users", "Tài khoản & phân quyền") },
      { key: "/cms/nvscan", icon: <QrcodeOutlined />, label: label("/cms/nvscan", "NVKD · Quét tra cứu") },
    ],
  },
];

function SideNav({ collapsed, onNavigate }: { collapsed?: boolean; onNavigate?: () => void }) {
  const path = usePathname();
  const active = path === "/cms" ? "/cms" : "/cms/" + (path.split("/")[2] ?? "");
  return (
    <div className="flex h-full flex-col">
      <div className={`flex h-16 shrink-0 items-center ${collapsed ? "justify-center" : "px-6"}`}>
        <Link href="/cms" aria-label="Về tổng quan">
          {collapsed ? <Logo light size={30} /> : <Logo light />}
        </Link>
      </div>
      <div className="no-scrollbar flex-1 overflow-y-auto pb-4">
        <Menu
          className="cms-menu"
          theme="dark"
          mode="inline"
          inlineCollapsed={collapsed}
          selectedKeys={[active]}
          items={NAV}
          onClick={onNavigate}
        />
      </div>
      {!collapsed && (
        <div className="m-3 rounded-2xl border border-white/15 bg-white/[0.07] p-4 text-white">
          <div className="text-sm font-semibold">Đồng bộ Bravo</div>
          <div className="mt-1 flex items-center gap-2 text-xs text-white/90">
            <span className="size-2 animate-pulse rounded-full bg-emerald-300" /> 09:55 · 02/12/2026
          </div>
        </div>
      )}
    </div>
  );
}

export default function CmsShell({ children }: { children: React.ReactNode }) {
  const screens = Grid.useBreakpoint();
  const isDesktop = screens.lg ?? true;
  const [collapsed, setCollapsed] = useState(false);
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-mesh flex min-h-dvh">
      {isDesktop && (
        <aside
          className={`bg-sidebar sticky top-0 h-dvh shrink-0 transition-[width] duration-200 ${collapsed ? "w-20" : "w-[260px]"}`}
        >
          <SideNav collapsed={collapsed} />
        </aside>
      )}
      {!isDesktop && (
        <Drawer
          open={open}
          onClose={() => setOpen(false)}
          placement="left"
          size={272}
          closable={false}
          styles={{ body: { padding: 0 }, section: { background: "transparent" } }}
          classNames={{ section: "bg-sidebar" }}
        >
          <SideNav onNavigate={() => setOpen(false)} />
        </Drawer>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="glass sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-line px-4 md:px-8">
          <Button
            type="text"
            aria-label="Thu gọn menu"
            icon={isDesktop ? collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined /> : <MenuUnfoldOutlined />}
            onClick={() => (isDesktop ? setCollapsed((v) => !v) : setOpen(true))}
          />
          <Input
            prefix={<SearchOutlined className="text-mut" />}
            placeholder="Tìm mã cuộn, đại lý, chương trình…"
            variant="filled"
            className="max-w-md rounded-xl"
            aria-label="Tìm kiếm"
          />
          <div className="ml-auto flex items-center gap-2">
            <ModeSwitch className="mr-1 hidden md:inline-flex" />
            <Badge count={3} size="small">
              <Button type="text" shape="circle" icon={<BellOutlined />} aria-label="Thông báo" />
            </Badge>
            <Dropdown
              menu={{
                items: [
                  { key: "1", label: "Hồ sơ" },
                  { key: "2", label: "Đổi mật khẩu" },
                  { type: "divider" },
                  { key: "3", label: <Link href="/">Đăng xuất</Link>, danger: true },
                ],
              }}
            >
              <button className="flex items-center gap-2 rounded-full py-1 pr-3 pl-1 transition hover:bg-brand-50">
                <Avatar className="bg-brand-gradient" size={32}>
                  A
                </Avatar>
                <span className="hidden text-left leading-tight sm:block">
                  <span className="block text-sm font-semibold">Admin THP</span>
                  <span className="block text-xs text-mut">admin.thp@demo.vn</span>
                </span>
              </button>
            </Dropdown>
          </div>
        </header>
        <main className="mx-auto w-full max-w-[1400px] flex-1 px-4 py-6 md:px-8 md:py-8">{children}</main>
      </div>
    </div>
  );
}
