"use client";

import { SearchOutlined, SyncOutlined } from "@ant-design/icons";
import { Input, Table, Tag } from "antd";
import { useState } from "react";
import ExportButton from "@/components/cms/export-button";
import PageHeader from "@/components/cms/page-header";
import StatusTag from "@/components/status-tag";
import { coils, dealer } from "@/lib/mock";
import { dvn, fmt } from "@/lib/format";

export default function CoilsPage() {
  const [q, setQ] = useState("");
  const data = coils.filter((c) => `${c.code} ${c.name} ${c.color}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <PageHeader title="Danh sách mã cuộn tôn" sub="Đồng bộ tự động từ Bravo 5 phút/lần · chỉ xem, không sửa" extra={<ExportButton name="Danh sách mã cuộn tôn" />} />
      <section className="card-soft p-5">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <Input allowClear prefix={<SearchOutlined className="text-mut" />} placeholder="Tìm mã cuộn, tên, màu…" className="max-w-xs" value={q} onChange={(e) => setQ(e.target.value)} />
          <Tag color="success" icon={<SyncOutlined spin />} className="rounded-full">Bravo · 09:55 02/12/2026</Tag>
          <Tag color="error" className="rounded-full">{coils.filter((c) => !c.sold).length} cuộn thiếu ngày bán</Tag>
        </div>
        <Table
          rowKey="code"
          dataSource={data}
          scroll={{ x: 1200 }}
          pagination={{ pageSize: 10, hideOnSinglePage: true }}
          columns={[
            { title: "Mã cuộn", dataIndex: "code", fixed: "left", render: (v) => <b>{v}</b> },
            { title: "Loại SP", dataIndex: "type" },
            { title: "Tên SP", dataIndex: "name" },
            { title: "Màu", dataIndex: "color", render: (v) => <span className="inline-flex items-center gap-2"><span className={`size-3 rounded-full ${v === "Đỏ đậm" ? "bg-red-700" : v === "Xanh ngọc" ? "bg-teal-500" : v === "Bạc" ? "bg-slate-300" : "bg-slate-500"}`} />{v}</span> },
            { title: "Quy cách", dataIndex: "spec" },
            { title: "Kg", dataIndex: "kg", align: "right", render: fmt },
            { title: "Mét", dataIndex: "m", align: "right", render: fmt },
            { title: "Ngày bán", dataIndex: "sold", render: (v) => (v ? dvn(v) : <StatusTag s="Thất bại" label="Thiếu" />) },
            { title: "Bán cho", dataIndex: "c1", render: (v) => dealer(v).store },
            { title: "QR ngoài", dataIndex: "outer", render: (o) => (o ? <StatusTag s="Thành công" label={dealer(o.by).store} /> : <span className="text-mut">—</span>) },
            { title: "QR trong", dataIndex: "inner", render: (o) => (o ? <StatusTag s="Thành công" label="Đã quét" /> : <span className="text-mut">—</span>) },
          ]}
        />
      </section>
    </>
  );
}
