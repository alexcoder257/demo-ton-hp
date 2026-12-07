"use client";

import { LeftOutlined } from "@ant-design/icons";
import { useRouter } from "next/navigation";

export default function AppHeader({
  title,
  back = true,
  right,
  dark = false,
}: {
  title: React.ReactNode;
  back?: boolean;
  right?: React.ReactNode;
  dark?: boolean;
}) {
  const router = useRouter();
  return (
    <header
      className={`safe-top sticky top-0 z-30 flex items-center gap-3 px-4 pb-3 ${dark ? "bg-transparent text-white" : "glass border-b border-line"}`}
    >
      {back && (
        <button
          onClick={() => (history.length > 1 ? router.back() : router.push("/app"))}
          aria-label="Quay lại"
          className={`grid size-9 shrink-0 place-items-center rounded-full ${dark ? "bg-white/15" : "bg-slate-100"}`}
        >
          <LeftOutlined />
        </button>
      )}
      <h1 className="min-w-0 flex-1 truncate text-[17px] font-bold">{title}</h1>
      {right}
    </header>
  );
}
