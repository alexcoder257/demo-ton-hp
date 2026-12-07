"use client";

import { PlusOutlined, SearchOutlined } from "@ant-design/icons";
import { Button, Input, Segmented, Table } from "antd";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import PageHeader from "@/components/cms/page-header";
import ProgramForm from "@/components/cms/program-form";
import StatCard from "@/components/cms/stat-card";
import StatusTag from "@/components/status-tag";
import Mechanic from "@/components/cms/mechanic";
import { programs } from "@/lib/mock";
import { dvn } from "@/lib/format";

const STATUS = ["Tất cả", "Đã duyệt", "Bản nháp", "Kết thúc"] as const;

export default function ProgramsPage() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [st, setSt] = useState<string>("Tất cả");
  const [open, setOpen] = useState(false);
  const data = programs.filter((p) => (st === "Tất cả" || p.status === st) && `${p.id} ${p.name}`.toLowerCase().includes(q.toLowerCase()));
  const count = (s: string) => programs.filter((p) => p.status === s).length;

  return (
    <>
      <PageHeader
        title="Chương trình"
        sub="Một mẫu chung cho mọi chương trình: chọn ghi nhận khi nào, tính theo kg / mét / lượt quét, và thưởng bằng tiền / quà / điểm."
        extra={<Button type="primary" icon={<PlusOutlined />} onClick={() => setOpen(true)}>Tạo chương trình</Button>}
      />

      <div className="mb-5 grid grid-cols-1 gap-4 md:grid-cols-3">
        <StatCard hot label="Đang chạy" value={count("Đã duyệt")} hint="Đại lý đang tích luỹ" />
        <StatCard label="Chờ duyệt" value={count("Bản nháp")} hint="Cần cấp duyệt xem trước khi chạy" />
        <StatCard label="Đã kết thúc" value={count("Kết thúc")} hint="Đang đổi quà / chốt thưởng" />
      </div>

      <section className="card-soft p-5">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <Input allowClear prefix={<SearchOutlined className="text-mut" />} placeholder="Tìm mã, tên chương trình…" className="max-w-xs" value={q} onChange={(e) => setQ(e.target.value)} />
          <Segmented value={st} onChange={(v) => setSt(v as string)} options={STATUS.map((s) => ({ value: s, label: s === "Đã duyệt" ? "Đang chạy" : s === "Bản nháp" ? "Chờ duyệt" : s }))} />
        </div>
        <Table
          rowKey="id"
          dataSource={data}
          pagination={false}
          scroll={{ x: 960 }}
          onRow={(p) => ({ onClick: () => router.push(`/cms/programs/${p.id}`), className: "cursor-pointer" })}
          columns={[
            { title: "Chương trình", dataIndex: "name", render: (v, p) => <div><Link href={`/cms/programs/${p.id}`} className="font-semibold text-ink">{v}</Link><div className="text-xs text-mut">{p.id}</div></div> },
            { title: "Cách tính", render: (_, p) => <Mechanic p={p} /> },
            { title: "Thời gian", render: (_, p) => `${dvn(p.from)} – ${dvn(p.to)}` },
            { title: "Áp dụng", dataIndex: "target" },
            { title: "Trạng thái", dataIndex: "status", render: (v) => <StatusTag s={v} label={v === "Bản nháp" ? "Chờ duyệt" : undefined} /> },
          ]}
        />
      </section>
      <ProgramForm open={open} onClose={() => setOpen(false)} />
    </>
  );
}
