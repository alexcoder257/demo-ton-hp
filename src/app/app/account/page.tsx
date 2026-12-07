"use client";

import { AppstoreOutlined, DeleteOutlined, FileTextOutlined, GiftOutlined, HistoryOutlined, LockOutlined, QuestionCircleOutlined, ReadOutlined, RightOutlined, UnorderedListOutlined } from "@ant-design/icons";
import { App } from "antd";
import Link from "next/link";
import { useState } from "react";
import AppHeader from "@/components/mobile/app-header";
import Sheet from "@/components/mobile/sheet";
import { Box, GhostBtn, KV } from "@/components/mobile/ui";
import { dealer, ME } from "@/lib/mock";

const LINKS = [
  ["/app/history", "Lịch sử quét mã", <HistoryOutlined key="h" />],
  ["/app/codes", "Mã đã ghi nhận tích lũy", <UnorderedListOutlined key="c" />],
  ["/app/gifts", "Quà của tôi", <GiftOutlined key="g" />],
  ["/app/news", "Tin tức", <ReadOutlined key="n" />],
  ["/app/support", "Trung tâm hỗ trợ", <QuestionCircleOutlined key="s" />],
] as const;

export default function Account() {
  const d = dealer(ME);
  const { message } = App.useApp();
  const [del, setDel] = useState(false);
  return (
    <>
      <AppHeader title="Tài khoản" back={false} />
      <div className="space-y-3 p-4">
        <div className="bg-ocean ring-deco relative flex items-center gap-3 overflow-hidden rounded-3xl p-4 text-white">
          <span className="grid size-14 place-items-center rounded-full bg-white/20 text-2xl font-extrabold">M</span>
          <div>
            <b className="block text-base">{d.store}</b>
            <span className="text-xs text-white/90">{d.phone} · {d.code}</span>
          </div>
        </div>
        <Box>
          <KV k="Tên cửa hàng" v={d.store} />
          <KV k="Chủ cửa hàng" v={d.owner} />
          <KV k="Địa chỉ" v={d.addr} />
          <KV k="Email" v="minhphat.ton@demo.vn" />
          <KV k="CCCD" v={`0010850xxxxx`} />
          <p className="mt-2 text-xs text-mut">Số điện thoại không sửa được. Sửa trên app chỉ cập nhật thông tin cửa hàng phía app, không đổi dữ liệu THP.</p>
        </Box>
        <div className="overflow-hidden rounded-2xl bg-white shadow-[var(--shadow-soft)]">
          {LINKS.map(([href, label, icon]) => (
            <Link key={href} href={href} className="flex items-center gap-3 border-b border-line px-4 py-3.5 text-sm font-semibold last:border-0">
              <span className="grid size-9 place-items-center rounded-xl bg-brand-50 text-brand-600">{icon}</span>
              <span className="flex-1">{label}</span>
              <RightOutlined className="text-xs text-slate-500" />
            </Link>
          ))}
          <button onClick={() => message.info("Mật khẩu gồm 6–20 ký tự")} className="flex w-full items-center gap-3 border-b border-line px-4 py-3.5 text-left text-sm font-semibold">
            <span className="grid size-9 place-items-center rounded-xl bg-brand-50 text-brand-600"><LockOutlined /></span>
            <span className="flex-1">Đổi mật khẩu</span>
            <RightOutlined className="text-xs text-slate-500" />
          </button>
          <Link href="/cms" className="flex items-center gap-3 border-b border-line px-4 py-3.5 text-sm font-semibold">
            <span className="grid size-9 place-items-center rounded-xl bg-brand-50 text-brand-600"><AppstoreOutlined /></span>
            <span className="flex-1">Chuyển sang CMS (demo)</span>
            <RightOutlined className="text-xs text-slate-500" />
          </Link>
          <Link href="/app/register" className="flex items-center gap-3 px-4 py-3.5 text-sm font-semibold">
            <span className="grid size-9 place-items-center rounded-xl bg-brand-50 text-brand-600"><FileTextOutlined /></span>
            <span className="flex-1">Xem luồng đăng ký</span>
            <RightOutlined className="text-xs text-slate-500" />
          </Link>
        </div>
        <button onClick={() => setDel(true)} className="flex w-full items-center gap-3 rounded-2xl bg-white px-4 py-3.5 text-left shadow-[var(--shadow-soft)]">
          <span className="grid size-9 place-items-center rounded-xl bg-red-50 text-red-600"><DeleteOutlined /></span>
          <span><b className="block text-sm text-red-600">Yêu cầu xoá tài khoản</b><span className="text-xs text-mut">Bắt buộc theo chính sách App Store</span></span>
        </button>
      </div>
      <Sheet open={del} onClose={() => setDel(false)}>
        <h3 className="text-center text-lg font-bold">Xoá tài khoản?</h3>
        <p className="mt-1 mb-4 text-center text-sm text-mut">Sau khi xoá bạn không thể đăng nhập hay khôi phục tài khoản này. (Demo: không xoá thật)</p>
        <button className="w-full rounded-2xl bg-red-600 py-3.5 font-bold text-white" onClick={() => { setDel(false); message.success("Đã gửi yêu cầu xoá"); }}>Gửi yêu cầu xoá</button>
        <GhostBtn className="mt-2" onClick={() => setDel(false)}>Huỷ</GhostBtn>
      </Sheet>
    </>
  );
}
