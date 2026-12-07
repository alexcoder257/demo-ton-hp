"use client";

import { AimOutlined, CameraOutlined, CheckOutlined, CloseOutlined, ExclamationOutlined, LoadingOutlined, PictureOutlined, WarningOutlined } from "@ant-design/icons";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import AppHeader from "@/components/mobile/app-header";
import Sheet from "@/components/mobile/sheet";
import { Box, GhostBtn, KV, PrimaryBtn } from "@/components/mobile/ui";
import { brand, dealer, innerSamples, kgProg, ME, outerSamples, points, type Coil } from "@/lib/mock";
import { fmt, vnd } from "@/lib/format";
import { simulateScan, type ScanResult } from "@/lib/scan";

const CoilInfo = ({ c }: { c: Coil }) => (
  <div className="rounded-2xl bg-slate-50 px-4 py-1">
    <KV k="Mã cuộn" v={c.code} />
    <KV k="Sản phẩm" v={c.name} />
    <KV k="Quy cách" v={c.spec} />
    <KV k="Màu sắc" v={c.color} />
    <KV k="Khối lượng" v={`${fmt(c.kg)} kg`} />
    <KV k="Số mét" v={`${fmt(c.m)} m`} />
  </div>
);

const Icon = ({ tone, children }: { tone: "ok" | "warn" | "err"; children: React.ReactNode }) => (
  <div
    className={`mx-auto mb-3 grid size-16 place-items-center rounded-full text-2xl ${
      tone === "ok" ? "bg-emerald-50 text-emerald-700" : tone === "warn" ? "bg-amber-50 text-amber-700" : "bg-red-50 text-red-600"
    }`}
  >
    {children}
  </div>
);

function ResultBody({ r, onClose, onForce }: { r: ScanResult; onClose: () => void; onForce: (code: string) => void }) {
  const router = useRouter();
  const title = (t: string, d?: string) => (
    <>
      <h3 className="text-center text-lg font-bold">{t}</h3>
      {d && <p className="mt-1 mb-4 text-center text-sm text-mut">{d}</p>}
    </>
  );
  switch (r.k) {
    case "notfound":
      return (<><Icon tone="err"><CloseOutlined /></Icon>{title("Không tìm thấy mã", `Mã ${r.code} không có trên hệ thống. Lượt quét không được ghi nhận.`)}<PrimaryBtn onClick={onClose}>Quét lại</PrimaryBtn></>);
    case "used":
      return (<><Icon tone="err"><ExclamationOutlined /></Icon>{title("Mã đã được sử dụng", `Cuộn ${r.c.code} đã được quét thành công trước đó. Lượt quét này được ghi vào báo cáo quét trùng.`)}<PrimaryBtn onClick={onClose}>Đóng</PrimaryBtn></>);
    case "missing":
      return (<><Icon tone="warn"><ExclamationOutlined /></Icon>{title("Thiếu thông tin cuộn tôn", `Cuộn ${r.c.code} chưa có ngày bán hoặc khối lượng từ nhà máy. Bạn quét lại sau khi dữ liệu được bổ sung.`)}<PrimaryBtn onClick={onClose}>Đã hiểu</PrimaryBtn></>);
    case "far":
      return (
        <>
          <Icon tone="warn"><AimOutlined /></Icon>
          {title(`Bạn đang cách cửa hàng ${fmt(r.dist)} m`, `Chương trình chỉ tính lượt quét trong bán kính ${fmt(kgProg().dist)} m. Nếu tiếp tục, lượt quét được lưu nhưng không cộng tích lũy.`)}
          <PrimaryBtn onClick={onClose}>Quay lại quét tại cửa hàng</PrimaryBtn>
          <GhostBtn className="mt-2" onClick={() => onForce(r.c.code)}>Vẫn tiếp tục</GhostBtn>
        </>
      );
    case "ok":
      return (
        <>
          {r.acc && (
            <div className="bg-ocean ring-deco relative mb-4 overflow-hidden rounded-3xl p-5 text-center text-white">
              <div className="text-xs text-white/90">Chúc mừng! Cuộn {r.c.code} được ghi nhận</div>
              <div className="my-1 text-4xl font-extrabold tracking-tight">+{fmt(r.c.kg)} kg</div>
              <div className="text-xs text-white/90">Tổng {fmt(r.acc.kg)} kg · thưởng dự kiến {vnd(r.acc.money)}</div>
            </div>
          )}
          <Icon tone="ok"><CheckOutlined /></Icon>
          {title("Quét mã thành công", r.far ? "Lượt quét này không được tính tích lũy do vượt khoảng cách cho phép." : r.transfer ? "Cuộn đang tính cho đại lý cấp 1 đã chuyển tích lũy sang bạn." : r.acc ? "Đã lưu ảnh chụp và vị trí quét." : "Đã ghi nhận tồn kho. Cuộn không thuộc điều kiện chương trình nên không cộng tích lũy.")}
          <CoilInfo c={r.c} />
          {r.acc && <PrimaryBtn className="mt-4" onClick={() => router.push("/app/programs/TLKG-Q4")}>Xem tích lũy</PrimaryBtn>}
          <GhostBtn className={r.acc ? "mt-2" : "mt-4"} onClick={onClose}>Quét tiếp</GhostBtn>
        </>
      );
    case "inner":
      return (
        <>
          <div className="relative mb-4 overflow-hidden rounded-3xl bg-gradient-to-br from-amber-300 to-orange-500 p-5 text-center text-amber-950">
            <div className="text-xs">Chúc mừng! Bạn được cộng</div>
            <div className="my-1 text-4xl font-extrabold tracking-tight">+{r.pts} điểm</div>
            <div className="text-xs">Điểm khả dụng {fmt(points.use + r.pts)}</div>
          </div>
          {title("Quét mã thành công")}
          <div className="mt-3"><CoilInfo c={r.c} /></div>
          <p className="mt-3 rounded-2xl bg-brand-50 p-3 text-[13px] text-brand-800">
            {brand.name} chứng nhận cuộn tôn mã “{r.c.code}” đã được kích hoạt bảo hành tại đại lý “{dealer(ME).store}” từ ngày 02/12/2026.
          </p>
          <GhostBtn className="mt-4" onClick={onClose}>Quét tiếp</GhostBtn>
        </>
      );
  }
}

function ScanScreen() {
  const { kind: raw } = useParams<{ kind: string }>();
  const kind = raw === "inner" ? "inner" : "outer";
  const sp = useSearchParams();
  const [far, setFar] = useState(sp.get("far") === "1");
  const [manual, setManual] = useState("");
  const [res, setRes] = useState<ScanResult | null>(null);
  const [open, setOpen] = useState(false);
  const [reading, setReading] = useState(false);
  const [broken, setBroken] = useState<"form" | "sent" | null>(null);

  // demo: ảnh tải lên luôn đọc ra một mã hợp lệ
  const fromPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.length) return;
    e.target.value = "";
    setReading(true);
    setTimeout(() => {
      setReading(false);
      run(kind === "outer" ? "12HKJ195" : "12HKJ181");
    }, 900);
  };

  const run = (code: string, force = false) => {
    setRes(simulateScan(kind, code, far, force));
    setOpen(true);
  };

  const demo = sp.get("code");
  useEffect(() => {
    if (demo) {
      const t = setTimeout(() => {
        setRes(simulateScan(kind, demo, sp.get("far") === "1"));
        setOpen(true);
      }, 450);
      return () => clearTimeout(t);
    }
  }, [demo, kind, sp]);

  const samples = kind === "outer" ? outerSamples : innerSamples;

  return (
    <div className="relative flex min-h-full flex-col bg-slate-950">
      <div className="absolute inset-x-0 top-0 z-10">
        <AppHeader dark title={`Quét mã ${kind === "outer" ? "ngoài" : "trong"}`} />
      </div>
      <div className="relative grid h-[400px] shrink-0 place-items-center pt-14 bg-[radial-gradient(circle_at_50%_45%,#24508f,#0b1626_70%)]">
        <div className="relative size-56">
          {["top-0 left-0 border-t-4 border-l-4 rounded-tl-3xl", "top-0 right-0 border-t-4 border-r-4 rounded-tr-3xl", "bottom-0 left-0 border-b-4 border-l-4 rounded-bl-3xl", "bottom-0 right-0 border-b-4 border-r-4 rounded-br-3xl"].map((c) => (
            <span key={c} className={`absolute size-12 border-white ${c}`} />
          ))}
          <div className="laser" />
        </div>
        <p className="absolute bottom-5 px-8 text-center text-[13px] text-white/90">
          {kind === "outer" ? "Quét tem QR dán bên ngoài cuộn khi nhập hàng" : "Quét tem QR trong lõi cuộn sau khi bóc seal"}
        </p>
      </div>

      <div className="flex-1 rounded-t-[28px] bg-[#f4f7fd] px-4 pt-5 pb-8">
        {kind === "outer" && (
          <div className="mb-4 grid grid-cols-2 rounded-2xl bg-slate-200/70 p-1 text-[13px] font-semibold">
            {[false, true].map((v) => (
              <button key={String(v)} onClick={() => setFar(v)} className={`rounded-xl py-2 transition ${far === v ? "bg-white text-brand-700 shadow-sm" : "text-mut"}`}>
                {v ? "Cách cửa hàng 1.350 m" : "Đang ở cửa hàng"}
              </button>
            ))}
          </div>
        )}
        <p className="mb-2 text-[12.5px] text-mut">Chạm một tem mẫu để mô phỏng camera quét:</p>
        <div className="grid grid-cols-2 gap-2">
          {samples.map(([code, d]) => (
            <button key={code} onClick={() => run(code)} className="rounded-2xl border border-line bg-white px-3 py-2 text-left transition active:scale-[.98]">
              <b className="block text-[13px]">{code}</b>
              <span className="text-[11.5px] text-mut">{d}</span>
            </button>
          ))}
        </div>
        <Box className="mt-4 flex gap-2 !p-2">
          <input
            value={manual}
            onChange={(e) => setManual(e.target.value)}
            placeholder="Hoặc nhập mã cuộn"
            aria-label="Nhập mã cuộn"
            className="min-w-0 flex-1 rounded-xl px-3 text-base outline-none"
          />
          <button disabled={!manual.trim()} onClick={() => run(manual.trim())} className="bg-brand-gradient rounded-xl px-5 py-2.5 font-bold text-white disabled:opacity-40">
            Quét
          </button>
        </Box>

        <p className="mt-5 mb-2 text-[13px] font-semibold text-ink">Không quét được?</p>
        <div className="grid grid-cols-2 gap-2">
          <label className="flex cursor-pointer flex-col items-center gap-1 rounded-2xl border border-line bg-white px-2 py-3 text-center text-[12.5px] font-semibold text-ink transition active:scale-[.98]">
            <input type="file" accept="image/*" className="sr-only" onChange={fromPhoto} />
            <PictureOutlined className="text-xl text-brand-600" />
            Tải ảnh tem từ máy
            <span className="text-[11px] font-normal text-mut">Đọc mã QR từ ảnh</span>
          </label>
          <button onClick={() => setBroken("form")} className="flex flex-col items-center gap-1 rounded-2xl border border-line bg-white px-2 py-3 text-center text-[12.5px] font-semibold text-ink transition active:scale-[.98]">
            <WarningOutlined className="text-xl text-amber-700" />
            Tem rách / mờ
            <span className="text-[11px] font-normal text-mut">Gửi ảnh để THP xử lý</span>
          </button>
        </div>
      </div>

      <Sheet open={reading} onClose={() => setReading(false)}>
        <div className="py-6 text-center">
          <LoadingOutlined className="text-3xl text-brand-600" />
          <p className="mt-3 font-semibold">Đang đọc mã QR từ ảnh…</p>
        </div>
      </Sheet>

      <Sheet open={!!broken} onClose={() => setBroken(null)}>
        {broken === "sent" ? (
          <>
            <Icon tone="ok"><CheckOutlined /></Icon>
            <h3 className="text-center text-lg font-bold">Đã gửi cho {brand.name}</h3>
            <p className="mt-1 mb-4 text-center text-sm text-mut">
              THP kiểm tra trong 24 giờ. Nếu hợp lệ, lượt quét được ghi nhận như quét bình thường và bạn nhận thông báo.
            </p>
            <PrimaryBtn onClick={() => setBroken(null)}>Đóng</PrimaryBtn>
          </>
        ) : (
          <>
            <h3 className="text-center text-lg font-bold">Gửi ảnh tem lỗi</h3>
            <p className="mt-1 mb-4 text-center text-sm text-mut">Chụp rõ tem và cả cuộn tôn để THP đối chiếu</p>
            <div className="mb-3 grid grid-cols-2 gap-2">
              {["Ảnh tem QR", "Ảnh cả cuộn tôn"].map((t) => (
                <label key={t} className="flex h-24 cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border-2 border-dashed border-brand-200 bg-brand-50/50 text-[12.5px] font-semibold text-brand-700">
                  <input type="file" accept="image/*" capture="environment" className="sr-only" />
                  <CameraOutlined className="text-xl" />
                  {t}
                </label>
              ))}
            </div>
            <label className="mb-4 block">
              <span className="mb-1 block text-[13px] font-semibold text-mut">Mã in trên tem (nếu đọc được)</span>
              <input className="w-full rounded-xl border border-line px-3 py-2.5 text-base outline-none focus:border-brand-400" placeholder="VD: 12HKJ195" />
            </label>
            <PrimaryBtn onClick={() => setBroken("sent")}>Gửi cho {brand.name}</PrimaryBtn>
            <GhostBtn className="mt-2" onClick={() => setBroken(null)}>Huỷ</GhostBtn>
          </>
        )}
      </Sheet>

      <Sheet open={open} onClose={() => setOpen(false)}>
        {res && <ResultBody r={res} onClose={() => setOpen(false)} onForce={(c) => run(c, true)} />}
      </Sheet>
    </div>
  );
}

/** remount khi query đổi (chuyển giữa các kịch bản demo) */
function Keyed() {
  const sp = useSearchParams();
  return <ScanScreen key={sp.toString()} />;
}

export default function ScanPage() {
  return (
    <Suspense>
      <Keyed />
    </Suspense>
  );
}
