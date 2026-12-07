/* Dữ liệu mẫu — port từ TônLink Blueprint. Không có backend. */

export const ME = "CT0099912";
export const C1 = "C1000021";
export const TODAY = "02/12/2026";

export type Dealer = {
  code: string;
  store: string;
  owner: string;
  phone: string;
  addr: string;
  region: "Miền Bắc" | "Miền Trung" | "Miền Nam";
  type: "C1" | "C2";
  member: "Đã duyệt" | "Đã khoá";
  active: boolean;
  geo: string;
  first: string;
  /** ngày đăng ký trên Web App */
  reg: string;
};

export const dealers: Dealer[] = [
  { code: ME, store: "Tôn Thép Minh Phát", owner: "Nguyễn Văn Minh", phone: "0912555018", addr: "12 Ngọc Hồi, Hoàng Mai, Hà Nội", region: "Miền Bắc", type: "C2", member: "Đã duyệt", active: true, geo: "21.0285, 105.8542", reg: "12/08/2024", first: "14/08/2024" },
  { code: "CT8900032", store: "Tôn Phú Mỹ", owner: "Trần Thị Hoa", phone: "0983555204", addr: "45 Quang Trung, Hà Đông, Hà Nội", region: "Miền Bắc", type: "C2", member: "Đã duyệt", active: true, geo: "20.9921, 105.7980", reg: "30/08/2024", first: "02/09/2024" },
  { code: C1, store: "Hưng Thịnh Steel", owner: "Vũ Hưng", phone: "0243555668", addr: "KCN Phố Nối A, Hưng Yên", region: "Miền Bắc", type: "C1", member: "Đã duyệt", active: true, geo: "20.9402, 106.0598", reg: "18/07/2024", first: "20/07/2024" },
  { code: "CT5500301", store: "Tôn Mái Việt", owner: "Đỗ Thanh Tùng", phone: "0977555430", addr: "88 Trần Phú, TP Bắc Ninh", region: "Miền Bắc", type: "C2", member: "Đã khoá", active: false, geo: "21.1861, 106.0763", reg: "09/10/2024", first: "11/10/2024" },
  { code: "CT4400512", store: "Tôn Thép Nam Phong", owner: "Hồ Nam", phone: "0938555122", addr: "301 Nguyễn Văn Linh, Đà Nẵng", region: "Miền Trung", type: "C2", member: "Đã duyệt", active: true, geo: "16.0544, 108.2022", reg: "03/03/2025", first: "05/03/2025" },
];

/* Hàng chờ đăng ký đại lý từ Web App — CMS duyệt thì mới tạo đại lý (sinh mã) */
export type Registration = {
  id: string;
  t: string;
  phone: string;
  store: string;
  owner: string;
  addr: string;
  region: "Miền Bắc" | "Miền Trung" | "Miền Nam";
  gps: string;
  /** khoảng cách từ vị trí GPS lúc đăng ký tới địa chỉ khai báo (m) */
  dist: number;
  /** đại lý đã có trùng SĐT hoặc CCCD */
  dup: string | null;
};
export const registrations: Registration[] = [
  { id: "DK-0212-03", t: "09:40 02/12/2026", phone: "0868555912", store: "Tôn Thép Hải Đăng", owner: "Phạm Hải", addr: "22 Lạch Tray, Ngô Quyền, Hải Phòng", region: "Miền Bắc", gps: "20.8449, 106.6881", dist: 3200, dup: null },
  { id: "DK-0212-02", t: "08:20 02/12/2026", phone: "0904555377", store: "Xưởng tôn Đức Long", owner: "Lê Đức Long", addr: "Km 8 QL5, Văn Lâm, Hưng Yên", region: "Miền Bắc", gps: "20.9812, 106.0309", dist: 40, dup: null },
  { id: "DK-0112-01", t: "16:05 01/12/2026", phone: "0977555430", store: "Tôn Thép Phúc An", owner: "Đỗ Thanh Tùng", addr: "Thôn Hậu, Đông Anh, Hà Nội", region: "Miền Bắc", gps: "21.1392, 105.8461", dist: 65, dup: "CT5500301" },
];

export const dealer = (code: string) =>
  dealers.find((d) => d.code === code) ?? ({ code, store: code } as Dealer);

export type Coil = {
  code: string;
  type: string;
  name: string;
  color: string;
  spec: string;
  kg: number;
  m: number;
  sold: string | null;
  c1: string;
  outer?: { by: string; t: string };
  inner?: { by: string; t: string };
};

const coil = (
  code: string,
  type: string,
  name: string,
  color: string,
  spec: string,
  kg: number,
  m: number,
  sold: string | null,
  extra: Partial<Coil> = {},
): Coil => ({ code, type, name, color, spec, kg, m, sold, c1: C1, ...extra });

export const coils: Coil[] = [
  coil("12HKJ158", "Tôn mạ màu", "Tôn màu G7 0.40", "Đỏ đậm", "0.40 × 1200", 5694, 1525, "2026-11-08", { outer: { by: ME, t: "08:40 20/11/2026" } }),
  coil("12HKJ176", "Tôn mạ màu", "Tôn màu G7 0.40", "Đỏ đậm", "0.40 × 1200", 5694, 1525, "2026-11-15", { outer: { by: ME, t: "09:05 28/11/2026" }, inner: { by: ME, t: "15:30 29/11/2026" } }),
  coil("12HKJ181", "Tôn mạ màu", "Tôn màu G7 0.40", "Đỏ đậm", "0.40 × 1200", 5694, 1525, "2026-11-22", { outer: { by: ME, t: "10:12 01/12/2026" } }),
  coil("12HKJ190", "Tôn mạ màu", "Tôn màu G7 0.40", "Xanh ngọc", "0.40 × 1200", 5694, 1525, "2026-11-25", { outer: { by: ME, t: "07:55 02/12/2026" }, inner: { by: ME, t: "09:10 02/12/2026" } }),
  coil("12HKJ195", "Tôn mạ màu", "Tôn màu G7 0.45", "Xanh ngọc", "0.45 × 1200", 6120, 1490, "2026-11-28"),
  coil("12HKJ201", "Tôn mạ màu", "Tôn màu G7 0.40", "Đỏ đậm", "0.40 × 1200", 5694, 1525, "2026-11-29"),
  coil("12HKJ210", "Tôn mạ màu", "Tôn màu G7 0.35", "Đỏ đậm", "0.35 × 1200", 4980, 1530, "2026-11-18", { outer: { by: "CT8900032", t: "14:20 26/11/2026" } }),
  coil("12HKJ230", "Tôn mạ màu", "Tôn màu G7 0.40", "Xám ghi", "0.40 × 1200", 5694, 1525, null),
  coil("12HKJ240", "Tôn mạ màu", "Tôn màu G7 0.40", "Đỏ đậm", "0.40 × 1200", 5694, 1525, "2026-11-21", { outer: { by: C1, t: "16:02 22/11/2026" } }),
  coil("12HKJ250", "Tôn mạ màu", "Tôn màu G7 0.40", "Đỏ đậm", "0.40 × 1200", 5694, 1525, "2026-10-15"),
  coil("12HKJ260", "Tôn mạ màu", "Tôn màu G7 0.45", "Đỏ đậm", "0.45 × 1200", 6120, 1490, "2026-11-26"),
  coil("12HLA105", "Tôn lạnh", "Tôn lạnh AZ150 0.45", "Bạc", "0.45 × 1219", 5980, 1420, "2026-11-20"),
  coil("12HKJ120", "Tôn mạ màu", "Tôn màu G7 0.40", "Đỏ đậm", "0.40 × 1200", 5694, 1525, "2026-11-05", { outer: { by: "CT8900032", t: "11:00 12/11/2026" } }),
  coil("12HKJ121", "Tôn mạ màu", "Tôn màu G7 0.40", "Xanh ngọc", "0.40 × 1200", 5694, 1525, "2026-11-05", { outer: { by: "CT4400512", t: "08:30 15/11/2026" } }),
];

export const coilOf = (code: string) => coils.find((c) => c.code === code.trim().toUpperCase());

export type Acc = { code: string; dealer: string; kg: number; t: string; status: "Đã tích lũy" | "Đã hủy" | "Đã chuyển"; upd?: string; why?: string };
export const acc: Acc[] = [
  { code: "12HKJ158", dealer: ME, kg: 5694, t: "08:40 20/11/2026", status: "Đã hủy", upd: "17:00 25/11/2026", why: "Cuộn bán cho công trình" },
  { code: "12HKJ176", dealer: ME, kg: 5694, t: "09:05 28/11/2026", status: "Đã tích lũy" },
  { code: "12HKJ181", dealer: ME, kg: 5694, t: "10:12 01/12/2026", status: "Đã tích lũy" },
  { code: "12HKJ190", dealer: ME, kg: 5694, t: "07:55 02/12/2026", status: "Đã tích lũy" },
  { code: "12HKJ210", dealer: "CT8900032", kg: 4980, t: "14:20 26/11/2026", status: "Đã tích lũy" },
  { code: "12HKJ120", dealer: "CT8900032", kg: 5694, t: "11:00 12/11/2026", status: "Đã tích lũy" },
  { code: "12HKJ240", dealer: C1, kg: 5694, t: "16:02 22/11/2026", status: "Đã tích lũy" },
];

export type Scan = { t: string; code: string; dealer: string; kind: "ngoài" | "trong"; result: "Thành công" | "Đã được sử dụng" | "Lệch vị trí"; dist: number };
export const scans: Scan[] = [
  { t: "07:55 02/12/2026", code: "12HKJ190", dealer: ME, kind: "ngoài", result: "Thành công", dist: 40 },
  { t: "09:10 02/12/2026", code: "12HKJ190", dealer: ME, kind: "trong", result: "Thành công", dist: 35 },
  { t: "10:12 01/12/2026", code: "12HKJ181", dealer: ME, kind: "ngoài", result: "Thành công", dist: 22 },
  { t: "09:12 30/11/2026", code: "12HKJ181", dealer: "CT8900032", kind: "ngoài", result: "Đã được sử dụng", dist: 15 },
  { t: "15:30 29/11/2026", code: "12HKJ176", dealer: ME, kind: "trong", result: "Thành công", dist: 31 },
  { t: "09:05 28/11/2026", code: "12HKJ176", dealer: ME, kind: "ngoài", result: "Thành công", dist: 18 },
  { t: "14:20 26/11/2026", code: "12HKJ210", dealer: "CT8900032", kind: "ngoài", result: "Lệch vị trí", dist: 2480 },
  { t: "16:02 22/11/2026", code: "12HKJ240", dealer: C1, kind: "ngoài", result: "Thành công", dist: 60 },
  { t: "08:30 15/11/2026", code: "12HKJ121", dealer: "CT4400512", kind: "ngoài", result: "Thành công", dist: 12 },
];

/* đại lý gửi ảnh khi tem rách / mờ, THP duyệt để ghi nhận lượt quét */
export const brokenTags = [
  { id: "TL-0212-01", t: "10:05 02/12/2026", dealer: ME, kind: "ngoài" as const, typed: "12HKJ201", note: "Tem bị rách góc khi bốc dỡ", status: "Chờ xử lý" },
  { id: "TL-3011-02", t: "15:40 30/11/2026", dealer: "CT8900032", kind: "trong" as const, typed: "", note: "Tem mờ do ẩm", status: "Chờ xử lý" },
  { id: "TL-2811-01", t: "09:12 28/11/2026", dealer: "CT4400512", kind: "ngoài" as const, typed: "12HKJ121", note: "", status: "Đã duyệt" },
];

export const excluded = [
  { code: "12HKJ158", t: "17:00 25/11/2026", by: "admin.thp" },
  { code: "12HKJ260", t: "09:00 27/11/2026", by: "admin.thp" },
];

export const groups = [
  { code: "MB-C2", name: "Nhóm KH miền Bắc", kind: "Khu vực địa lý", n: 5, active: true, upd: "20/10/2026" },
  { code: "MT-C2", name: "Nhóm KH miền Trung", kind: "Khu vực địa lý", n: 1, active: true, upd: "20/10/2026" },
  { code: "VIP-Q4", name: "Đại lý thân thiết Q4", kind: "Danh sách cụ thể", n: 3, active: true, upd: "01/11/2026" },
  { code: "C1-ALL", name: "Toàn bộ đại lý cấp 1", kind: "Thuộc tính KH", n: 1, active: false, upd: "15/09/2026" },
];

export type ProgKind = "kg" | "met" | "diem";
export type Program = {
  id: string;
  name: string;
  kind: ProgKind;
  status: "Đã duyệt" | "Bản nháp" | "Kết thúc" | "Từ chối";
  from: string;
  to: string;
  deadline?: string;
  price?: number;
  dist?: number;
  reg?: string;
  pts?: number;
  cap?: number;
  attrs?: Record<string, string[]>;
  target: string;
  registered?: string[];
  tiers?: { m: number; gift: string; qty: number }[];
  result?: number;
  show: boolean;
};

const metTiers = (q1 = 2) => [
  { m: 3000, gift: "Bộ đồ bảo hộ lao động", qty: q1 },
  { m: 6000, gift: "Máy bắn vít cầm tay", qty: 1 },
  { m: 9000, gift: "Máy cắt tôn cầm tay", qty: 1 },
  { m: 12000, gift: "Xe rùa inox", qty: 1 },
];

export const programs: Program[] = [
  { id: "TLKG-Q4", name: "Tích lũy khối lượng tôn Q4/2026", kind: "kg", status: "Đã duyệt", from: "2026-11-01", to: "2026-12-31", deadline: "2027-01-10", price: 300, dist: 1000, attrs: { "Loại sản phẩm": ["Tôn mạ màu"], "Màu sắc": ["Đỏ đậm", "Xanh ngọc"] }, target: "Nhóm KH miền Bắc", show: true },
  { id: "TLM-XUAN27", name: "Tích lũy mét tôn Xuân 2027", kind: "met", status: "Đã duyệt", reg: "01/11 – 31/12/2026", from: "2026-11-01", to: "2027-02-28", attrs: { "Loại sản phẩm": ["Tôn mạ màu", "Tôn lạnh"] }, target: "Tất cả khách hàng", registered: ["CT8900032", "CT4400512"], tiers: metTiers(2), show: true },
  { id: "TLM-Q3", name: "Tích lũy mét tôn Q3/2026", kind: "met", status: "Kết thúc", reg: "01/07 – 31/07/2026", from: "2026-07-01", to: "2026-09-30", attrs: { "Loại sản phẩm": ["Tôn mạ màu"] }, target: "Tất cả khách hàng", registered: [ME, "CT8900032"], tiers: metTiers(1), result: 12400, show: true },
  { id: "TD-QRT", name: "Tích điểm quét QR bên trong 2026", kind: "diem", status: "Đã duyệt", from: "2026-01-01", to: "2026-12-31", pts: 10, cap: 500, target: "Tất cả khách hàng", show: false },
  { id: "TLKG-MT01", name: "Tích lũy khối lượng miền Trung T1/2027", kind: "kg", status: "Bản nháp", from: "2027-01-01", to: "2027-01-31", deadline: "2027-02-10", price: 250, dist: 1500, attrs: { "Loại sản phẩm": ["Tôn mạ màu"] }, target: "Nhóm KH miền Trung", show: false },
];
export const prog = (id: string) => programs.find((p) => p.id === id);

/* Một mẫu chương trình chung: "type" = ghi nhận khi nào + tính theo đơn vị nào + thưởng bằng gì.
   3 chương trình cũ (kg / mét / điểm) chỉ là 3 tổ hợp có sẵn. */
export const TRIGGERS = { outer: "Quét tem ngoài", inner: "Quét tem trong" } as const;
export const UNITS = { kg: "Khối lượng (kg)", m: "Chiều dài (mét)", scan: "Lượt quét" } as const;
export const REWARDS = { money: "Tiền thưởng", gift: "Quà theo mức", point: "Điểm" } as const;
export type Mechanic = { trigger: keyof typeof TRIGGERS; unit: keyof typeof UNITS; reward: keyof typeof REWARDS };

export const MECH: Record<ProgKind, Mechanic> = {
  kg: { trigger: "outer", unit: "kg", reward: "money" },
  met: { trigger: "outer", unit: "m", reward: "gift" },
  diem: { trigger: "inner", unit: "scan", reward: "point" },
};
const UNIT_SHORT = { kg: "kg", m: "mét", scan: "lượt quét" } as const;
export const kindName: Record<ProgKind, string> = {
  kg: `Theo ${UNIT_SHORT.kg} · ${REWARDS.money}`,
  met: `Theo ${UNIT_SHORT.m} · ${REWARDS.gift}`,
  diem: `Theo ${UNIT_SHORT.scan} · ${REWARDS.point}`,
};

export const points = { rank: 1240, use: 860 };

export const ptx = [
  { t: "09:10 02/12/2026", dealer: ME, type: "Tích điểm", prog: "Quét QR bên trong", desc: "Cuộn 12HKJ190", use: 10, rank: 10 },
  { t: "15:30 29/11/2026", dealer: ME, type: "Tích điểm", prog: "Quét QR bên trong", desc: "Cuộn 12HKJ176", use: 10, rank: 10 },
  { t: "10:00 20/11/2026", dealer: ME, type: "Tiêu điểm", prog: "Đổi bộ đồ bảo hộ", desc: "Đổi ưu đãi", use: -300, rank: 0 },
  { t: "08:15 18/11/2026", dealer: "CT8900032", type: "Tích điểm", prog: "Quét QR bên trong", desc: "Cuộn 12HKJ120", use: 10, rank: 10 },
];

/* màu hạng: điểm đầu gradient đều ≥ 4.5:1 với chữ trắng */
export const tiers = [
  { name: "Thành viên", min: 0, from: "#475569", to: "#1e293b", rate: 1, ben: "Tích điểm cơ bản" },
  { name: "Bạc", min: 500, from: "#64748b", to: "#334155", rate: 1.1, ben: "+10% điểm, ưu tiên giao quà" },
  { name: "Vàng", min: 1500, from: "#b45309", to: "#78350f", rate: 1.25, ben: "+25% điểm, quà sinh nhật cửa hàng" },
  { name: "Kim cương", min: 4000, from: "#0e7490", to: "#0e3473", rate: 1.5, ben: "+50% điểm, NVKD chăm sóc riêng" },
];
export const tierOf = (p: number) => [...tiers].reverse().find((t) => p >= t.min)!;
export const nextTier = (p: number) => tiers.find((t) => t.min > p);

export const rewards = [
  { id: "R1", name: "Bộ đồ bảo hộ lao động", pts: 300, left: 120, lim: 2 },
  { id: "R2", name: "Máy bắn vít cầm tay", pts: 800, left: 40, lim: 1 },
  { id: "R3", name: "Thước đo laser 40 m", pts: 1200, left: 15, lim: 1 },
];

export type GiftStatus = "Mới" | "Chờ giao" | "Đã giao" | "Hoàn thành";
export const gifts: { id: string; dealer: string; prog: string; item: string; qty: number; pts: number; status: GiftStatus; t: string }[] = [
  { id: "G1", dealer: ME, prog: "Đổi điểm", item: "Bộ đồ bảo hộ lao động", qty: 1, pts: 300, status: "Chờ giao", t: "20/11/2026" },
  { id: "G2", dealer: "CT8900032", prog: "Đổi điểm", item: "Máy bắn vít cầm tay", qty: 1, pts: 800, status: "Mới", t: "28/11/2026" },
  { id: "G3", dealer: "CT4400512", prog: "Tích lũy mét tôn Q3/2026", item: "Máy cắt tôn cầm tay", qty: 1, pts: 0, status: "Đã giao", t: "05/10/2026" },
  { id: "G4", dealer: "CT8900032", prog: "Tích lũy mét tôn Q3/2026", item: "Bộ đồ bảo hộ lao động", qty: 2, pts: 0, status: "Hoàn thành", t: "03/10/2026" },
  { id: "G5", dealer: ME, prog: "Tích lũy mét tôn Q3/2026", item: "Máy bắn vít cầm tay", qty: 1, pts: 0, status: "Mới", t: "01/12/2026" },
];

export const products = [
  { name: "Tôn màu G7", fade: 10, rust: 15 },
  { name: "Tôn màu Premium", fade: 15, rust: 20 },
  { name: "Tôn lạnh AZ150", fade: 0, rust: 20 },
];

export const warranties = [
  { t: "14:05 30/11/2026", dealer: ME, buyer: "Lê Thị Thu", phone: "0915555710", addr: "Thôn Đông, Thanh Trì, Hà Nội", items: [{ prod: "Tôn màu G7", d: "30/11/2026" }] },
  { t: "10:40 25/11/2026", dealer: "CT8900032", buyer: "Ngô Văn Bình", phone: "0986555201", addr: "Phú Lãm, Hà Đông, Hà Nội", items: [{ prod: "Tôn màu Premium", d: "25/11/2026" }, { prod: "Tôn lạnh AZ150", d: "25/11/2026" }] },
];

export const notifOrder = ["Chương trình", "Trả thưởng", "Thông tin chung", "Hệ thống"] as const;
export const notifs = [
  { id: 1, type: "Trả thưởng", title: "Trừ tích lũy cuộn 12HKJ158", body: "Cuộn 12HKJ158 xác nhận bán cho công trình, trừ 5.694 kg. Tích lũy còn lại 17.082 kg, tiền thưởng dự kiến 5.124.600 đ.", t: "17:00 25/11/2026", read: false },
  { id: 5, type: "Trả thưởng", title: "Ghi nhận tích lũy cuộn 12HKJ190", body: "Cuộn 12HKJ190 được cộng 5.694 kg. Tổng 17.082 kg, tiền thưởng dự kiến 5.124.600 đ.", t: "07:56 02/12/2026", read: true },
  { id: 2, type: "Chương trình", title: "Ra mắt chương trình tích lũy khối lượng Q4", body: "300 đ/kg cho tôn màu G7 bán từ 01/11 đến 31/12/2026. Hạn chót quét mã 10/01/2027.", t: "08:00 01/11/2026", read: true },
  { id: 3, type: "Thông tin chung", title: "Lịch nghỉ Tết Dương lịch", body: "Tổng đài nghỉ ngày 01/01/2027, các chức năng trên app vẫn hoạt động bình thường.", t: "09:00 28/11/2026", read: false },
  { id: 4, type: "Hệ thống", title: "Cập nhật phiên bản 2.3", body: "Thêm cảnh báo vị trí khi quét mã ngoài.", t: "07:00 20/11/2026", read: true },
];

export const campaigns = [
  { code: "TB-0112", name: "Ra mắt CT tích lũy kg Q4", type: "Chương trình", target: "Nhóm KH miền Bắc", status: "Đã gửi", t: "08:00 01/11/2026" },
  { code: "TB-2811", name: "Lịch nghỉ Tết Dương lịch", type: "Thông tin chung", target: "Tất cả", status: "Đã gửi", t: "09:00 28/11/2026" },
  { code: "TB-1512", name: "Nhắc hạn chót quét mã", type: "Chương trình", target: "Nhóm KH miền Bắc", status: "Đã lên lịch", t: "08:00 05/01/2027" },
];

export const news = [
  { id: 0, cat: "Sản phẩm", title: "Tôn màu G7 lớp sơn chống bám bụi", img: "/images/news/coil-factory.webp", t: "28/11/2026", body: "Lớp sơn mới giảm bám bụi, giữ màu lâu hơn trong điều kiện nắng nóng." },
  { id: 1, cat: "Khuyến mãi", title: "Tích lũy khối lượng Q4: 300 đ/kg", img: "/images/news/red-roof.webp", t: "01/11/2026", body: "Quét mã ngoài khi nhập hàng để được cộng khối lượng." },
  { id: 2, cat: "Sự kiện", title: "Hội nghị khách hàng miền Bắc 2026", img: "/images/news/conference.webp", t: "15/10/2026", body: "Diễn ra tại Hà Nội, dành cho đại lý cấp 1 và cấp 2." },
  { id: 3, cat: "Sản phẩm", title: "Hướng dẫn bảo quản cuộn tôn tại kho", img: "/images/news/warehouse.webp", t: "02/10/2026", body: "Kê cao, tránh ẩm, không xếp chồng quá 3 cuộn." },
];

/** ảnh banner chương trình trên app */
export const programImg = (id: string) =>
  ({ "TLKG-Q4": "/images/promo/dealer-store.webp", "TLM-XUAN27": "/images/promo/roofer.webp", "TLM-Q3": "/images/news/red-roof.webp" })[id] ??
  "/images/news/coil-factory.webp";

export const faq = [
  { g: "Quét mã QR", items: [
    ["Quét ngoài và quét trong khác nhau thế nào?", "QR ngoài quét khi nhập hàng để ghi nhận tồn kho và tích lũy. QR trong nằm trong lõi cuộn, quét khi bóc seal để truy vết và cộng điểm."],
    ["Vì sao mã báo đã được sử dụng?", "Mỗi mã chỉ ghi nhận cho lượt quét thành công đầu tiên. Nếu bạn là người nhập cuộn, hãy liên hệ hotline để kiểm tra."],
  ] },
  { g: "Tích lũy & đổi quà", items: [
    ["Tiền thưởng dự kiến là gì?", "Số tiền tạm tính theo khối lượng hợp lệ × đơn giá. Số chính thức chốt sau hạn chót quét mã."],
    ["Vì sao bị trừ tích lũy?", "Cuộn được xác nhận bán cho công trình sẽ không tính tích lũy."],
  ] },
  { g: "Câu hỏi khác", items: [["Đổi số điện thoại đăng nhập?", "Liên hệ hotline để cập nhật dữ liệu khách hàng."]] },
];

export const users = [
  { email: "admin.thp@demo.vn", name: "Quản trị viên THP", role: "Admin", active: true },
  { email: "duyet.ct@demo.vn", name: "Trưởng phòng KD", role: "Cấp duyệt", active: true },
  { email: "nvkd01@demo.vn", name: "Nguyễn Hoàng (NVKD)", role: "NV kinh doanh", active: true },
  { email: "nvkd02@demo.vn", name: "Trần Quang (NVKD)", role: "NV kinh doanh", active: false },
];

export const exportsLog = [
  { no: "XK-20261201-01", name: "Báo cáo tiền thưởng dự kiến", status: "Đã xử lý", t: "16:30 01/12/2026" },
  { no: "XK-20261130-03", name: "Báo cáo quét mã ngoài", status: "Thất bại", t: "11:02 30/11/2026" },
  { no: "XK-20261128-02", name: "Danh sách khách hàng", status: "Đã xử lý", t: "09:15 28/11/2026" },
];

export const brand = {
  name: "Tôn Hòa Phát",
  display: "Tôn Hòa Phát",
  hotline: "1800 555 016",
  desc: "Nhà sản xuất tôn mạ kẽm, mạ lạnh, mạ màu.",
};

export const termsText =
  "Khi đăng ký đại lý, cửa hàng đồng ý cho nhà sản xuất ghi nhận vị trí, ảnh chụp và lịch sử quét mã để tính thưởng và bảo hành.";

/* ---------- domain helpers ---------- */
export const kgProg = () => prog("TLKG-Q4")!;

export const inTarget = (p: Program, code: string) => {
  const d = dealer(code);
  if (p.target === "Tất cả khách hàng") return true;
  if (p.target === "Nhóm KH miền Bắc") return d.region === "Miền Bắc";
  if (p.target === "Nhóm KH miền Trung") return d.region === "Miền Trung";
  return false;
};

const attrOk = (p: Program, c: Coil) =>
  Object.entries(p.attrs ?? {}).every(([k, v]) => v.includes(k === "Loại sản phẩm" ? c.type : c.color));

export const myAcc = (code: string) => {
  const a = acc.filter((x) => x.dealer === code && x.status === "Đã tích lũy");
  const kg = a.reduce((s, x) => s + x.kg, 0);
  return { n: a.length, kg, money: kg * (kgProg().price ?? 0) };
};

export const myMeters = (code: string) => {
  const p = prog("TLM-XUAN27")!;
  return coils
    .filter((c) => c.outer?.by === code && !excluded.some((e) => e.code === c.code) && attrOk(p, c))
    .reduce((s, c) => s + c.m, 0);
};

/* các tem mẫu để mô phỏng camera */
export const outerSamples: [string, string][] = [
  ["12HKJ195", "Hợp lệ, cộng kg"],
  ["12HKJ240", "Đang tính cho C1"],
  ["12HKJ176", "Đã quét rồi"],
  ["12HKJ210", "Đại lý khác đã quét"],
  ["12HKJ230", "Thiếu ngày bán"],
  ["12HKJ250", "Bán ngoài kỳ"],
  ["12HKJ260", "Cuộn công trình"],
  ["XK999", "Mã không tồn tại"],
];
export const innerSamples: [string, string][] = [
  ["12HKJ181", "Hợp lệ, +điểm"],
  ["12HKJ195", "Hợp lệ, +điểm"],
  ["12HKJ190", "Đã quét rồi"],
  ["XK999", "Mã không tồn tại"],
];
