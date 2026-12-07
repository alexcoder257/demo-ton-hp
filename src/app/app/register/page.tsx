"use client";

import { CameraOutlined, CheckOutlined, ClockCircleOutlined, EnvironmentFilled, LeftOutlined } from "@ant-design/icons";
import Link from "next/link";
import { useState } from "react";
import { LogoMark } from "@/components/logo";
import { Box, GhostBtn, PrimaryBtn } from "@/components/mobile/ui";
import { brand, termsText } from "@/lib/mock";

const STEPS = ["Số điện thoại", "OTP", "Cửa hàng", "Điều khoản", "Chờ duyệt"];
const inputCls = "w-full rounded-xl border border-line bg-white px-3 py-3 text-base outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100";

const Label = ({ t, children }: { t: string; children: React.ReactNode }) => (
  <label className="mb-3 block">
    <span className="mb-1 block text-[13px] font-semibold text-mut">{t}</span>
    {children}
  </label>
);

export default function Register() {
  const [step, setStep] = useState(0);
  const [phone, setPhone] = useState("0868555912");
  const [pass, setPass] = useState("matkhau1");
  const [err, setErr] = useState("");
  const next = () => setStep((s) => s + 1);

  const first = () => {
    const p = phone.replace(/\s/g, "");
    if (!/^0\d{9}$/.test(p)) return setErr("Số điện thoại gồm 10 số, bắt đầu bằng 0");
    if (pass.length < 6 || pass.length > 20) return setErr("Mật khẩu gồm 6–20 ký tự");
    setErr("");
    next();
  };

  const demo = { store: "Tôn Thép Hải Đăng", owner: "Phạm Hải", addr: "22 Lạch Tray, Ngô Quyền, Hải Phòng" };

  const body = [
    <>
      <div className="mx-auto mt-6 mb-4 w-fit"><LogoMark size={72} /></div>
      <h2 className="text-center text-2xl font-extrabold">Đăng ký đại lý</h2>
      <p className="mt-1 mb-6 text-center text-sm text-mut">Đăng ký để quét mã cuộn tôn và nhận thưởng từ {brand.name}</p>
      <Label t="Số điện thoại"><input className={inputCls} value={phone} inputMode="numeric" onChange={(e) => setPhone(e.target.value)} /></Label>
      <Label t="Mật khẩu (6–20 ký tự)"><input className={inputCls} type="password" value={pass} onChange={(e) => setPass(e.target.value)} /></Label>
      {err && <p className="mb-3 text-sm font-medium text-red-600">{err}</p>}
      <PrimaryBtn onClick={first}>Tiếp theo</PrimaryBtn>
      <p className="mt-4 text-center text-sm text-mut">Đã có tài khoản? <Link href="/app" className="font-semibold text-brand-700">Đăng nhập</Link></p>
    </>,
    <>
      <h2 className="mt-6 text-2xl font-extrabold">Nhập mã OTP</h2>
      <p className="mt-1 text-sm text-mut">Mã gồm 6 số đã gửi qua SMS tới {phone}</p>
      <div className="my-6 grid grid-cols-6 gap-2">
        {"482913".split("").map((x, i) => (
          <span key={i} className="grid h-14 place-items-center rounded-2xl border-2 border-brand-200 bg-white text-2xl font-extrabold text-brand-700">{x}</span>
        ))}
      </div>
      <PrimaryBtn onClick={next}>Xác thực</PrimaryBtn>
      <p className="mt-3 text-center text-sm text-mut">Gửi lại mã sau 58 giây</p>
    </>,
    <>
      <h2 className="mt-6 text-2xl font-extrabold">Thông tin cửa hàng</h2>
      <p className="mt-1 mb-5 text-sm text-mut">{brand.name} dùng thông tin này để xác minh và duyệt cửa hàng</p>
      <Label t="Tên cửa hàng"><input className={inputCls} defaultValue={demo.store} /></Label>
      <Label t="Họ tên chủ cửa hàng"><input className={inputCls} defaultValue={demo.owner} /></Label>
      <Label t="Địa chỉ"><input className={inputCls} defaultValue={demo.addr} /></Label>
      <div className="mb-3 grid grid-cols-2 gap-3">
        {["Ảnh CCCD chủ cửa hàng", "Ảnh mặt tiền cửa hàng"].map((t) => (
          <button key={t} className="flex h-24 flex-col items-center justify-center gap-1 rounded-2xl border-2 border-dashed border-brand-200 bg-white text-[12.5px] font-semibold text-brand-700">
            <CameraOutlined className="text-xl" />
            {t}
          </button>
        ))}
      </div>
      <div className="mb-5 flex items-center gap-3 rounded-2xl bg-emerald-50 p-3 text-[13px] text-emerald-800 ring-1 ring-emerald-200">
        <EnvironmentFilled className="text-lg" />
        <span>Đã lấy vị trí hiện tại. Hãy đăng ký khi đang ở cửa hàng, vị trí này sẽ là toạ độ cửa hàng khi được duyệt.</span>
      </div>
      <PrimaryBtn onClick={next}>Tiếp theo</PrimaryBtn>
    </>,
    <>
      <h2 className="mt-6 mb-4 text-2xl font-extrabold">Điều khoản đại lý</h2>
      <Box className="mb-5 max-h-64 overflow-auto text-sm leading-relaxed text-mut">{termsText}</Box>
      <PrimaryBtn onClick={next}>Đồng ý & gửi đăng ký</PrimaryBtn>
    </>,
    <Box key="done" className="mt-8">
      <div className="mx-auto mb-3 grid size-16 place-items-center rounded-full bg-amber-50 text-2xl text-amber-700 ring-1 ring-amber-200"><ClockCircleOutlined /></div>
      <h3 className="text-center text-lg font-bold">Đã gửi đăng ký</h3>
      <p className="mt-1 mb-5 text-center text-sm text-mut">
        {brand.name} sẽ kiểm tra thông tin và duyệt trong 1 ngày làm việc. Có thể có nhân viên gọi xác minh.
      </p>
      <ol className="mb-5 space-y-3">
        {[
          ["Gửi đăng ký", "Đã xong", true],
          [`${brand.name} duyệt đại lý`, "Đang chờ · bạn sẽ nhận SMS khi có kết quả", false],
          ["Bắt đầu quét mã, tích lũy thưởng", "Sau khi được duyệt", false],
        ].map(([t, d, ok], i) => (
          <li key={i} className="flex gap-3">
            <span className={`grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold ${ok ? "bg-brand-gradient text-white" : i === 1 ? "bg-amber-100 text-amber-800" : "bg-slate-100 text-slate-600"}`}>
              {ok ? <CheckOutlined /> : i + 1}
            </span>
            <span>
              <b className="block text-sm">{t}</b>
              <span className="text-xs text-mut">{d}</span>
            </span>
          </li>
        ))}
      </ol>
      <Link href="/cms/members"><PrimaryBtn>Demo: mở CMS để duyệt</PrimaryBtn></Link>
      <GhostBtn className="mt-2" onClick={() => setStep(0)}>Làm lại luồng</GhostBtn>
    </Box>,
  ][step];

  return (
    <div className="bg-brand-gradient-soft min-h-full">
      <div className="safe-top glass sticky top-0 z-20 px-4 pb-3">
        <div className="mb-2 flex items-center gap-3">
          {step > 0 && step < STEPS.length - 1 ? (
            <button aria-label="Quay lại" onClick={() => setStep((s) => s - 1)} className="grid size-9 place-items-center rounded-full bg-white"><LeftOutlined /></button>
          ) : (
            <Link href="/app" aria-label="Về app" className="grid size-9 place-items-center rounded-full bg-white"><LeftOutlined /></Link>
          )}
          <span className="text-sm font-semibold text-mut">Bước {step + 1}/{STEPS.length} · {STEPS[step]}</span>
        </div>
        <div className="flex gap-1">
          {STEPS.map((s, i) => <div key={s} className={`h-1.5 flex-1 rounded-full ${i <= step ? "bg-gradient-to-r from-brand-600 to-brand-800" : "bg-white"}`} />)}
        </div>
      </div>
      <div className="px-5 pb-10">{body}</div>
    </div>
  );
}
