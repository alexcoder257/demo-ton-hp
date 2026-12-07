/* Tag trạng thái — mọi cặp màu chữ/nền đạt ≥ 5:1 (WCAG AA). */
type Tone = "success" | "warning" | "error" | "info" | "neutral" | "gold" | "indigo" | "cyan";

const CLS: Record<Tone, string> = {
  success: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  warning: "bg-amber-50 text-amber-800 ring-amber-200",
  error: "bg-red-50 text-red-700 ring-red-200",
  info: "bg-brand-50 text-brand-700 ring-brand-200",
  neutral: "bg-slate-100 text-slate-700 ring-slate-200",
  gold: "bg-amber-50 text-amber-800 ring-amber-200",
  indigo: "bg-indigo-50 text-indigo-700 ring-indigo-200",
  cyan: "bg-cyan-50 text-cyan-800 ring-cyan-200",
};

const TONE: Record<string, Tone> = {
  "Chờ duyệt": "warning",
  "Đã khoá": "error",
  "Trùng tài khoản": "error",
  "Chờ xử lý": "warning",
  "Đã duyệt": "success",
  "Bản nháp": "neutral",
  "Kết thúc": "indigo",
  "Từ chối": "error",
  "Đã tích lũy": "success",
  "Đã hủy": "error",
  "Đã chuyển": "warning",
  "Thành công": "success",
  "Đã được sử dụng": "error",
  "Lệch vị trí": "warning",
  "Mới": "info",
  "Chờ giao": "warning",
  "Đã giao": "indigo",
  "Hoàn thành": "success",
  "Đang xử lý": "info",
  "Đã xử lý": "success",
  "Thất bại": "error",
  "Đã gửi": "success",
  "Đã lên lịch": "warning",
  "Hoạt động": "success",
  "Ngưng": "error",
  kg: "info",
  met: "cyan",
  diem: "gold",
  C1: "indigo",
  C2: "neutral",
  "Tích điểm": "success",
  "Tiêu điểm": "warning",
};

export default function StatusTag({ s, label }: { s: string; label?: React.ReactNode }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs leading-5 font-semibold whitespace-nowrap ring-1 ring-inset ${CLS[TONE[s] ?? "neutral"]}`}
    >
      {label ?? s}
    </span>
  );
}
