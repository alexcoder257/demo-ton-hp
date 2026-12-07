"use client";

import { CameraOutlined, CheckCircleFilled, CloseCircleFilled, ScanOutlined } from "@ant-design/icons";
import { App, Descriptions, Empty, Input, Table, Upload } from "antd";
import { useState } from "react";
import PageHeader from "@/components/cms/page-header";
import StatusTag from "@/components/status-tag";
import { coilOf, dealer } from "@/lib/mock";
import { dvn, fmt } from "@/lib/format";

const SAMPLES = ["12HKJ181", "12HKJ195", "12HKJ240", "12HKJ230", "XK999"];

export default function NvScanPage() {
  const { message } = App.useApp();
  const [last, setLast] = useState<string | null>(null);
  const [hist, setHist] = useState<{ code: string; t: string; ok: boolean }[]>([]);
  const c = last ? coilOf(last) : undefined;

  const scan = (code: string) => {
    setLast(code);
    setHist((h) => [{ code, t: `10:${String(30 + h.length).padStart(2, "0")} 02/12/2026`, ok: !!coilOf(code) }, ...h]);
  };

  return (
    <>
      <PageHeader title="Quét tra cứu cuộn" sub="Màn hình của tài khoản NV kinh doanh khi mở CMS trên điện thoại. Chỉ tra cứu, không tích điểm, không nhận thưởng." />
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.4fr_1fr]">
        <section className="card-soft p-6">
          <div className="bg-ocean relative grid h-48 place-items-center overflow-hidden rounded-2xl">
            <div className="relative size-32 rounded-2xl border-4 border-white/80">
              <div className="laser" />
            </div>
            <span className="absolute bottom-3 flex items-center gap-2 text-sm text-white/90"><ScanOutlined /> Đưa tem QR vào khung để quét</span>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <Upload.Dragger
              accept="image/*"
              showUploadList={false}
              beforeUpload={() => {
                message.loading({ content: "Đang đọc mã QR từ ảnh…", key: "qr", duration: 0.8 });
                setTimeout(() => { message.success({ content: "Đã đọc được mã 12HKJ195", key: "qr" }); scan("12HKJ195"); }, 800);
                return false;
              }}
              className="[&_.ant-upload-drag]:!rounded-2xl"
            >
              <p className="text-2xl text-brand-600"><CameraOutlined /></p>
              <p className="mt-1 text-sm font-semibold">Không quét được? Tải ảnh tem lên</p>
              <p className="text-xs text-mut">Hệ thống đọc mã QR từ ảnh chụp</p>
            </Upload.Dragger>
            <div className="flex flex-col justify-center gap-2 rounded-2xl border border-dashed border-line p-4">
              <span className="text-sm font-semibold">Tem mờ, chỉ đọc được chữ?</span>
              <Input.Search placeholder="Nhập mã in trên tem" enterButton="Tra cứu" onSearch={(v) => v.trim() && scan(v.trim().toUpperCase())} />
            </div>
          </div>
          <p className="mt-4 mb-2 text-xs text-mut">Hoặc chạm một tem mẫu:</p>
          <div className="flex flex-wrap gap-2">
            {SAMPLES.map((x) => (
              <button
                key={x}
                onClick={() => scan(x)}
                className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition ${last === x ? "border-transparent bg-brand-gradient text-white shadow-[var(--shadow-glow)]" : "border-line bg-white hover:border-brand-400"}`}
              >
                {x}
              </button>
            ))}
          </div>
          <div className="mt-5">
            {!last ? (
              <Empty description="Chưa quét cuộn nào" />
            ) : c ? (
              <>
                <div className="mb-3 flex items-center gap-2 font-semibold text-emerald-700"><CheckCircleFilled /> Mã hợp lệ</div>
                <Descriptions
                  bordered
                  size="small"
                  column={{ xs: 1, md: 2 }}
                  items={[
                    ["Mã cuộn", c.code], ["Sản phẩm", c.name], ["Quy cách", c.spec], ["Màu sắc", c.color],
                    ["Khối lượng", `${fmt(c.kg)} kg`], ["Số mét", `${fmt(c.m)} m`], ["Ngày bán", dvn(c.sold)],
                    ["Đã bán cho", dealer(c.c1).store], ["Quét ngoài", c.outer ? dealer(c.outer.by).store : "Chưa quét"],
                    ["Quét trong", c.inner ? dealer(c.inner.by).store : "Chưa quét"],
                  ].map(([label, children]) => ({ label, children }))}
                />
              </>
            ) : (
              <div className="flex items-center gap-2 font-semibold text-red-600"><CloseCircleFilled /> Mã {last} không có trên hệ thống.</div>
            )}
          </div>
        </section>
        <section className="card-soft p-5">
          <h3 className="mb-4 text-base font-bold">Lịch sử quét</h3>
          <Table
            rowKey={(r) => r.t + r.code}
            pagination={false}
            dataSource={hist}
            columns={[
              { title: "Thời gian", dataIndex: "t" },
              { title: "Mã cuộn", dataIndex: "code", render: (v) => <b>{v}</b> },
              { title: "Kết quả", dataIndex: "ok", render: (v) => (v ? <StatusTag s="Thành công" label="Hợp lệ" /> : <StatusTag s="Thất bại" label="Không hợp lệ" />) },
            ]}
          />
        </section>
      </div>
    </>
  );
}
