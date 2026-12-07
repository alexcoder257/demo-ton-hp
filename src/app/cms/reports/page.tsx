"use client";

import { EnvironmentOutlined, PictureOutlined, SearchOutlined } from "@ant-design/icons";
import { App, Button, DatePicker, Input, Select, Table, Tabs, type TableColumnsType } from "antd";
import { useState } from "react";
import Photo from "@/components/photo";
import ExportButton from "@/components/cms/export-button";
import PageHeader from "@/components/cms/page-header";
import StatusTag from "@/components/status-tag";
import { brokenTags, coilOf, dealer, dealers, scans, type Scan } from "@/lib/mock";
import { fmt } from "@/lib/format";

const cinfo = (s: Scan) => {
  const c = coilOf(s.code);
  return c ? `${c.name} · ${c.color} · ${fmt(c.kg)} kg` : "—";
};

const base: TableColumnsType<Scan> = [
  { title: "Thời gian", dataIndex: "t" },
  { title: "Mã cuộn", dataIndex: "code", render: (v) => <b>{v}</b> },
];

const scanCols: TableColumnsType<Scan> = [
  ...base,
  { title: "Thông tin cuộn", render: (_, s) => cinfo(s) },
  { title: "Cửa hàng", dataIndex: "dealer", render: (v) => dealer(v).store },
  { title: "Kết quả", dataIndex: "result", render: (v) => <StatusTag s={v} /> },
  { title: "Ảnh / tọa độ", render: () => <span className="flex gap-2 text-brand-600"><PictureOutlined /><EnvironmentOutlined /></span> },
];

const TABS: { key: string; label: string; rows: Scan[]; cols: TableColumnsType<Scan> }[] = [
  { key: "outer", label: "Quét mã ngoài", rows: scans.filter((s) => s.kind === "ngoài"), cols: scanCols },
  { key: "inner", label: "Quét mã trong", rows: scans.filter((s) => s.kind === "trong"), cols: scanCols },
  {
    key: "dup",
    label: "Quét trùng mã",
    rows: scans.filter((s) => s.result === "Đã được sử dụng"),
    cols: [
      ...base,
      { title: "Cửa hàng quét trùng", dataIndex: "dealer", render: (v) => dealer(v).store },
      { title: "Người quét đầu tiên", render: (_, s) => { const c = coilOf(s.code); const o = s.kind === "ngoài" ? c?.outer : c?.inner; return o ? dealer(o.by).store : "—"; } },
      { title: "Loại", dataIndex: "kind", render: (v) => `Quét ${v}` },
    ],
  },
  {
    key: "geo",
    label: "Lệch tọa độ cửa hàng",
    rows: scans.filter((s) => s.dist > 1000),
    cols: [
      ...base,
      { title: "Cửa hàng", dataIndex: "dealer", render: (v) => dealer(v).store },
      { title: "Tọa độ cửa hàng", dataIndex: "dealer", key: "geo", render: (v) => dealer(v).geo || "—" },
      { title: "Khoảng cách", dataIndex: "dist", align: "right", render: (v) => <b className="text-amber-700">{fmt(v)} m</b> },
    ],
  },
];

function BrokenTags() {
  const { message } = App.useApp();
  const [rows, setRows] = useState(brokenTags);
  const set = (id: string, status: string) => {
    setRows((x) => x.map((r) => (r.id === id ? { ...r, status } : r)));
    message.success(status === "Đã duyệt" ? "Đã ghi nhận lượt quét, đại lý nhận thông báo" : "Đã từ chối, đại lý nhận thông báo");
  };
  return (
    <Table
      rowKey="id"
      pagination={false}
      scroll={{ x: 980 }}
      dataSource={rows}
      columns={[
        { title: "Thời gian", dataIndex: "t" },
        { title: "Đại lý", dataIndex: "dealer", render: (v) => dealer(v).store },
        {
          title: "Ảnh gửi lên",
          render: () => (
            <div className="flex gap-1.5">
              {["/images/news/warehouse.webp", "/images/news/coil-factory.webp"].map((src) => (
                <span key={src} className="relative size-12 overflow-hidden rounded-lg"><Photo src={src} sizes="48px" /></span>
              ))}
            </div>
          ),
        },
        { title: "Loại tem", dataIndex: "kind", render: (v) => `Tem ${v}` },
        { title: "Mã đại lý nhập", dataIndex: "typed", render: (v) => (v ? <b>{v}</b> : <span className="text-mut">Không đọc được</span>) },
        { title: "Ghi chú", dataIndex: "note", render: (v) => v || "—" },
        {
          title: "",
          render: (_, r) =>
            r.status === "Chờ xử lý" ? (
              <div className="flex gap-2">
                <Button size="small" danger onClick={() => set(r.id, "Từ chối")}>Từ chối</Button>
                <Button size="small" type="primary" onClick={() => set(r.id, "Đã duyệt")}>Ghi nhận</Button>
              </div>
            ) : (
              <StatusTag s={r.status} />
            ),
        },
      ]}
    />
  );
}

export default function ReportsPage() {
  return (
    <>
      <PageHeader title="Báo cáo quét mã" sub="Mỗi báo cáo lọc theo thời gian, cửa hàng, mã cuộn; xuất Excel qua hàng đợi" extra={<ExportButton name="Báo cáo quét mã" />} />
      <section className="card-soft px-5 pb-5">
        <Tabs
          items={[...TABS.map((t) => ({
            key: t.key,
            label: (
              <span>
                {t.label} <span className="ml-1 rounded-full bg-brand-50 px-2 text-xs font-semibold text-brand-600">{t.rows.length}</span>
              </span>
            ),
            children: (
              <>
                <div className="mb-4 flex flex-wrap gap-3">
                  <Input allowClear prefix={<SearchOutlined className="text-mut" />} placeholder="Tìm mã cuộn…" className="max-w-60" />
                  <DatePicker.RangePicker format="DD/MM/YYYY" />
                  <Select allowClear placeholder="Cửa hàng" className="min-w-52" options={dealers.map((d) => ({ value: d.code, label: d.store }))} />
                </div>
                <Table rowKey={(r) => r.t + r.code + r.dealer} pagination={false} scroll={{ x: 900 }} dataSource={t.rows} columns={t.cols} />
              </>
            ),
          })),
          {
            key: "broken",
            label: (
              <span>
                Tem lỗi chờ xử lý <span className="ml-1 rounded-full bg-amber-100 px-2 text-xs font-semibold text-amber-800">{brokenTags.filter((b) => b.status === "Chờ xử lý").length}</span>
              </span>
            ),
            children: (
              <>
                <p className="mb-4 text-sm text-mut">Đại lý gửi ảnh khi tem rách / mờ không quét được. Ghi nhận thì lượt quét được tính như quét bình thường (vẫn áp dụng quy tắc người quét đầu tiên).</p>
                <BrokenTags />
              </>
            ),
          }]}
        />
      </section>
    </>
  );
}
