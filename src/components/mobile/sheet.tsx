"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

/** Bottom sheet nằm gọn trong màn hình app (khung điện thoại hoặc full màn). */
export default function Sheet({
  open,
  onClose,
  children,
}: {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const [show, setShow] = useState(open);
  // giữ sheet trong DOM thêm 220ms để chạy hiệu ứng đóng
  if (open && !show) setShow(true);
  useEffect(() => {
    if (open || !show) return;
    const t = setTimeout(() => setShow(false), 220);
    return () => clearTimeout(t);
  }, [open, show]);
  if (!show) return null;
  const node = (
    <div
      className={`sheet-overlay absolute inset-0 z-40 flex items-end bg-slate-950/45 transition-opacity duration-200 ${open ? "opacity-100" : "opacity-0"}`}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`sheet-panel no-scrollbar max-h-[90%] w-full overflow-y-auto rounded-t-[28px] bg-white px-5 pt-3 pb-8 transition-transform duration-200 ${open ? "translate-y-0" : "translate-y-full"}`}
      >
        <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-slate-200" />
        {children}
      </div>
    </div>
  );
  const host = document.getElementById("app-screen");
  return host ? createPortal(node, host) : node;
}
