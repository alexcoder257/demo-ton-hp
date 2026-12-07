"use client";

import { AppstoreOutlined, MobileOutlined } from "@ant-design/icons";
import Link from "next/link";
import { usePathname } from "next/navigation";

/** Công tắc chuyển giữa CMS và Web App (bản demo) */
export default function ModeSwitch({ className = "" }: { className?: string }) {
  const path = usePathname();
  const app = path.startsWith("/app");
  const item = (href: string, on: boolean, icon: React.ReactNode, label: string) => (
    <Link
      href={href}
      aria-current={on ? "page" : undefined}
      className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-semibold whitespace-nowrap transition ${
        on ? "bg-brand-gradient text-white shadow-[var(--shadow-glow)]" : "text-[#435266] hover:text-brand-700"
      }`}
    >
      {icon}
      {label}
    </Link>
  );
  return (
    <nav aria-label="Chuyển CMS / Web App" className={`inline-flex rounded-full border border-line bg-white p-1 shadow-[var(--shadow-soft)] ${className}`}>
      {item("/cms", !app, <AppstoreOutlined />, "CMS")}
      {item("/app", app, <MobileOutlined />, "Web App")}
    </nav>
  );
}
