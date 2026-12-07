"use client";

import { DeleteOutlined, PlusOutlined, ThunderboltOutlined } from "@ant-design/icons";
import { App, Button, Checkbox, DatePicker, Drawer, Form, Input, InputNumber, Select } from "antd";
import { useEffect } from "react";
import { groups, REWARDS, TRIGGERS, UNITS, type Mechanic } from "@/lib/mock";
import { fmt } from "@/lib/format";

type Tier = { at: number; gift: string; qty: number };
type Values = Mechanic & {
  id: string;
  name: string;
  target: string;
  join: "auto" | "register";
  products: string[];
  colors: string[];
  dist: number;
  price: number;
  pts: number;
  cap: number;
  tiers: Tier[];
};

const UNIT_SHORT = { kg: "kg", m: "m", scan: "lượt" } as const;

const TEMPLATES: { label: string; hint: string; v: Partial<Values> }[] = [
  { label: "Tiền thưởng theo kg", hint: "như CT Q4/2026", v: { trigger: "outer", unit: "kg", reward: "money", join: "auto", price: 300 } },
  {
    label: "Quà theo mét tôn",
    hint: "như CT Xuân 2027",
    v: { trigger: "outer", unit: "m", reward: "gift", join: "register", tiers: [{ at: 3000, gift: "Bộ đồ bảo hộ lao động", qty: 1 }, { at: 6000, gift: "Máy bắn vít cầm tay", qty: 1 }] },
  },
  { label: "Điểm khi quét tem trong", hint: "nuôi hạng loyalty", v: { trigger: "inner", unit: "scan", reward: "point", join: "auto", pts: 10, cap: 500 } },
];

const DEFAULTS: Partial<Values> = {
  trigger: "outer",
  unit: "kg",
  reward: "money",
  join: "auto",
  target: "Tất cả khách hàng",
  products: ["Tôn mạ màu"],
  colors: [],
  dist: 1000,
  price: 300,
  pts: 10,
  cap: 500,
  tiers: [{ at: 3000, gift: "Bộ đồ bảo hộ lao động", qty: 1 }],
};

/** Ô chọn dạng thẻ cho các lựa chọn "type" */
function CardPick<T extends string>({
  value,
  onChange,
  options,
}: {
  value?: T;
  onChange?: (v: T) => void;
  options: { value: T; label: string; desc: string }[];
}) {
  return (
    <div className={`grid gap-2 ${options.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}>
      {options.map((o) => {
        const on = value === o.value;
        return (
          <button
            type="button"
            key={o.value}
            onClick={() => onChange?.(o.value)}
            aria-pressed={on}
            className={`rounded-xl border-2 p-3 text-left transition ${on ? "border-brand-600 bg-brand-50" : "border-line bg-white hover:border-brand-300"}`}
          >
            <b className={`block text-sm ${on ? "text-brand-800" : "text-ink"}`}>{o.label}</b>
            <span className="text-xs text-mut">{o.desc}</span>
          </button>
        );
      })}
    </div>
  );
}

const Section = ({ n, title, children }: { n: number; title: string; children: React.ReactNode }) => (
  <section className="rounded-2xl border border-line p-5">
    <h4 className="mb-4 flex items-center gap-2.5 font-bold">
      <span className="bg-brand-gradient grid size-6 place-items-center rounded-full text-xs text-white">{n}</span>
      {title}
    </h4>
    {children}
  </section>
);

function Preview({ v }: { v: Partial<Values> }) {
  if (!v.trigger || !v.unit || !v.reward) return null;
  const u = UNIT_SHORT[v.unit];
  const when = v.trigger === "outer" ? "quét tem ngoài khi nhập hàng" : "quét tem trong khi bóc cuộn";
  const what = [v.products?.join(", "), v.colors?.length ? `màu ${v.colors.join(", ")}` : ""].filter(Boolean).join(" · ") || "mọi sản phẩm";
  const gain =
    v.reward === "money"
      ? `được ${fmt(v.price)} đ cho mỗi ${u}, chi trả sau hạn chót quét mã`
      : v.reward === "point"
        ? `được ${fmt(v.pts)} điểm mỗi ${u}${v.cap ? `, tối đa ${fmt(v.cap)} điểm` : ""}`
        : `tích luỹ ${v.unit === "scan" ? "lượt quét" : u}, đạt mức nào nhận quà mức đó (${(v.tiers ?? []).map((t) => `${fmt(t.at)} ${u}`).join(" / ") || "chưa có mức"}), đổi quà khi chương trình kết thúc`;
  return (
    <div className="bg-ocean ring-deco relative overflow-hidden rounded-2xl p-5 text-white">
      <div className="text-xs font-semibold tracking-wide text-white/90 uppercase">Đại lý sẽ thấy</div>
      <p className="relative mt-2 text-[15px] leading-relaxed">
        {v.join === "register" ? "Đại lý đăng ký tham gia, sau đó mỗi" : "Mỗi"} lần <b>{when}</b> cuộn {what}
        {v.trigger === "outer" && v.dist ? ` trong bán kính ${fmt(v.dist)} m quanh cửa hàng` : ""}, đại lý <b>{gain}</b>.
      </p>
    </div>
  );
}

export default function ProgramForm({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { message } = App.useApp();
  const [form] = Form.useForm<Values>();
  const v = (Form.useWatch([], form) ?? {}) as Partial<Values>;

  // quà theo mức: mặc định đại lý phải đăng ký
  const reward = v.reward;
  useEffect(() => {
    if (reward === "gift") form.setFieldValue("join", "register");
  }, [reward, form]);

  const u = v.unit ? UNIT_SHORT[v.unit] : "";

  return (
    <Drawer
      open={open}
      onClose={onClose}
      size={760}
      title="Tạo chương trình"
      destroyOnHidden
      footer={
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs text-mut">Lưu thành Bản nháp, cần cấp duyệt trước khi chạy.</span>
          <div className="flex gap-2">
            <Button onClick={onClose}>Huỷ</Button>
            <Button type="primary" onClick={() => form.validateFields().then(() => { message.success("Đã lưu bản nháp, chờ cấp duyệt"); onClose(); })}>
              Lưu bản nháp
            </Button>
          </div>
        </div>
      }
    >
      <Form form={form} layout="vertical" initialValues={DEFAULTS} className="space-y-4">
        <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-slate-50 p-3">
          <span className="flex items-center gap-1.5 text-sm font-semibold text-ink"><ThunderboltOutlined className="text-brand-600" /> Bắt đầu từ mẫu:</span>
          {TEMPLATES.map((t) => (
            <button
              type="button"
              key={t.label}
              onClick={() => form.setFieldsValue(t.v)}
              className="rounded-full border border-line bg-white px-3 py-1 text-[13px] font-semibold text-ink transition hover:border-brand-400"
              title={t.hint}
            >
              {t.label}
            </button>
          ))}
        </div>

        <Section n={1} title="Thông tin chung">
          <div className="grid grid-cols-1 gap-x-4 md:grid-cols-2">
            <Form.Item name="id" label="Mã chương trình" rules={[{ required: true, pattern: /^[A-Za-z0-9-]+$/, message: "Chữ, số, gạch ngang" }]}>
              <Input placeholder="VD: TL-Q1-2027" />
            </Form.Item>
            <Form.Item name="name" label="Tên chương trình" rules={[{ required: true, message: "Nhập tên" }]}>
              <Input placeholder="VD: Tích lũy Quý 1/2027" />
            </Form.Item>
            <Form.Item name="range" label="Thời gian ghi nhận" rules={[{ required: true, message: "Chọn thời gian" }]}>
              <DatePicker.RangePicker className="w-full" format="DD/MM/YYYY" />
            </Form.Item>
            <Form.Item name="deadline" label="Hạn chót quét mã" tooltip="Cuộn bán trong kỳ vẫn được quét tới ngày này">
              <DatePicker className="w-full" format="DD/MM/YYYY" />
            </Form.Item>
            <Form.Item name="target" label="Đại lý áp dụng">
              <Select options={[{ value: "Tất cả khách hàng", label: "Tất cả đại lý" }, ...groups.filter((g) => g.active).map((g) => ({ value: g.name }))]} />
            </Form.Item>
            <Form.Item name="join" label="Cách tham gia">
              <Select options={[{ value: "auto", label: "Tự động tham gia" }, { value: "register", label: "Đại lý bấm đăng ký" }]} />
            </Form.Item>
          </div>
        </Section>

        <Section n={2} title="Ghi nhận khi nào">
          <Form.Item name="trigger" className="mb-4">
            <CardPick
              options={[
                { value: "outer", label: TRIGGERS.outer, desc: "Lúc nhập hàng · ghi tồn kho" },
                { value: "inner", label: TRIGGERS.inner, desc: "Lúc bóc cuộn · biết cuộn bán ở đâu" },
              ]}
            />
          </Form.Item>
          <div className="grid grid-cols-1 gap-x-4 md:grid-cols-[1fr_1fr_160px]">
            <Form.Item name="products" label="Loại sản phẩm" rules={[{ required: true, type: "array", min: 1, message: "Chọn ít nhất 1" }]}>
              <Checkbox.Group options={["Tôn mạ màu", "Tôn lạnh", "Tôn kẽm"]} />
            </Form.Item>
            <Form.Item name="colors" label="Màu sắc" tooltip="Bỏ trống = mọi màu">
              <Select mode="multiple" allowClear placeholder="Mọi màu" options={["Đỏ đậm", "Xanh ngọc", "Xám ghi", "Bạc"].map((c) => ({ value: c }))} />
            </Form.Item>
            <Form.Item name="dist" label="Bán kính quét">
              <InputNumber className="w-full" min={100} step={100} suffix="m" />
            </Form.Item>
          </div>
        </Section>

        <Section n={3} title="Tính theo">
          <Form.Item name="unit" className="mb-0">
            <CardPick
              options={[
                { value: "kg", label: UNITS.kg, desc: "Cộng kg của cuộn từ Bravo" },
                { value: "m", label: UNITS.m, desc: "Cộng số mét của cuộn" },
                { value: "scan", label: UNITS.scan, desc: "Mỗi lượt quét hợp lệ tính 1" },
              ]}
            />
          </Form.Item>
        </Section>

        <Section n={4} title="Thưởng bằng">
          <Form.Item name="reward" className="mb-4">
            <CardPick
              options={[
                { value: "money", label: REWARDS.money, desc: `Đơn giá × số ${u}` },
                { value: "gift", label: REWARDS.gift, desc: "Đạt mức nào nhận quà mức đó" },
                { value: "point", label: REWARDS.point, desc: "Cộng điểm, xét hạng thành viên" },
              ]}
            />
          </Form.Item>

          {v.reward === "money" && (
            <Form.Item name="price" label={`Tiền thưởng mỗi ${u}`} className="mb-0 max-w-xs">
              <InputNumber className="w-full" min={1} suffix="đ" />
            </Form.Item>
          )}
          {v.reward === "point" && (
            <div className="grid max-w-md grid-cols-2 gap-x-4">
              <Form.Item name="pts" label={`Điểm mỗi ${u}`} className="mb-0"><InputNumber className="w-full" min={1} /></Form.Item>
              <Form.Item name="cap" label="Trần điểm" className="mb-0"><InputNumber className="w-full" min={0} /></Form.Item>
            </div>
          )}
          {v.reward === "gift" && (
            <Form.List name="tiers">
              {(fields, { add, remove }) => (
                <div className="rounded-xl bg-slate-50 p-3">
                  <div className="mb-2 grid grid-cols-[36px_140px_1fr_80px_32px] gap-2 px-1 text-xs font-semibold text-mut">
                    <span>Mức</span><span>Cần đạt</span><span>Quà</span><span>SL</span><span />
                  </div>
                  {fields.map((f, i) => (
                    <div key={f.key} className="mb-2 grid grid-cols-[36px_140px_1fr_80px_32px] items-center gap-2">
                      <span className="text-center text-sm font-bold text-brand-700">{i + 1}</span>
                      <Form.Item name={[f.name, "at"]} noStyle><InputNumber className="w-full" min={1} suffix={u} /></Form.Item>
                      <Form.Item name={[f.name, "gift"]} noStyle><Input placeholder="Tên quà" /></Form.Item>
                      <Form.Item name={[f.name, "qty"]} noStyle><InputNumber className="w-full" min={1} /></Form.Item>
                      <Button type="text" aria-label="Xoá mức" icon={<DeleteOutlined />} onClick={() => remove(f.name)} />
                    </div>
                  ))}
                  <Button size="small" icon={<PlusOutlined />} disabled={fields.length >= 10} onClick={() => add({ at: ((v.tiers?.at(-1)?.at ?? 0) || 0) + 3000, gift: "", qty: 1 })}>
                    Thêm mức (tối đa 10)
                  </Button>
                </div>
              )}
            </Form.List>
          )}
        </Section>

        <Preview v={v} />
      </Form>
    </Drawer>
  );
}
