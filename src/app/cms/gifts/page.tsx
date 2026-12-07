"use client";

import { CarOutlined, CheckCircleOutlined, CheckOutlined, ClockCircleOutlined, GiftOutlined } from "@ant-design/icons";
import { App, Button, Table } from "antd";
import { useState } from "react";
import ExportButton from "@/components/cms/export-button";
import PageHeader from "@/components/cms/page-header";
import StatusTag from "@/components/status-tag";
import { dealer, gifts as seed, type GiftStatus } from "@/lib/mock";
import { fmt } from "@/lib/format";

/* Mỗi trạng thái = ai đang phải làm gì */
const STAGES: { s: GiftStatus; title: string; who: string; icon: React.ReactNode; act?: boolean }[] = [
  { s: "Chờ giao", title: "Cần giao", who: "THP cần giao quà", icon: <CarOutlined />, act: true },
  { s: "Mới", title: "Đại lý chưa yêu cầu", who: "Đã đổi quà, đại lý chưa bấm lấy quà", icon: <GiftOutlined /> },
  { s: "Đã giao", title: "Đang chờ xác nhận", who: "THP đã giao, chờ đại lý xác nhận", icon: <ClockCircleOutlined /> },
  { s: "Hoàn thành", title: "Hoàn thành", who: "Đại lý đã xác nhận nhận quà", icon: <CheckCircleOutlined /> },
];

export default function GiftsPage() {
  const { message } = App.useApp();
  const [rows, setRows] = useState(seed);
  const [f, setF] = useState<GiftStatus>("Chờ giao");
  const list = rows.filter((g) => g.status === f);

  return (
    <>
      <PageHeader
        title="Giao quà cho đại lý"
        sub="Quà đại lý đổi bằng điểm, hoặc nhận khi đạt mức trong chương trình thưởng quà. THP giao quà và theo dõi tới khi đại lý xác nhận đã nhận trên app."
        extra={<ExportButton name="Yêu cầu nhận quà" />}
      />

      <div className="mb-5 grid grid-cols-2 gap-4 xl:grid-cols-4">
        {STAGES.map((x) => {
          const on = f === x.s;
          const n = rows.filter((g) => g.status === x.s).length;
          return (
            <button
              key={x.s}
              onClick={() => setF(x.s)}
              aria-pressed={on}
              className={`relative overflow-hidden rounded-2xl p-5 text-left transition ${
                on ? "bg-ocean text-white shadow-[var(--shadow-glow)]" : "card-soft hover:border-brand-300"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-sm font-semibold ${on ? "text-white" : "text-ink"}`}>{x.title}</span>
                <span className={`grid size-9 place-items-center rounded-xl text-lg ${on ? "bg-white/20" : x.act ? "bg-amber-50 text-amber-700" : "bg-brand-50 text-brand-700"}`}>{x.icon}</span>
              </div>
              <div className="mt-1 text-3xl font-extrabold">{n}</div>
              <div className={`text-xs ${on ? "text-white/90" : "text-mut"}`}>{x.who}</div>
            </button>
          );
        })}
      </div>

      <section className="card-soft p-5">
        <h3 className="mb-4 text-base font-bold">
          {STAGES.find((x) => x.s === f)!.title} <span className="font-normal text-mut">· {list.length} yêu cầu</span>
        </h3>
        <Table
          rowKey="id"
          pagination={false}
          scroll={{ x: 900 }}
          dataSource={list}
          columns={[
            { title: "Ngày đổi", dataIndex: "t" },
            { title: "Đại lý", dataIndex: "dealer", render: (v) => <div><b>{dealer(v).store}</b><div className="text-xs text-mut">{dealer(v).phone}</div></div> },
            { title: "Quà", render: (_, g) => <b>{g.item} × {g.qty}</b> },
            { title: "Nguồn", render: (_, g) => (g.pts ? `Đổi ${fmt(g.pts)} điểm` : g.prog) },
            { title: "Giao tới", dataIndex: "dealer", key: "addr", ellipsis: true, render: (v) => dealer(v).addr },
            { title: "Trạng thái", dataIndex: "status", render: (v) => <StatusTag s={v} /> },
            {
              title: "",
              render: (_, g) =>
                g.status === "Chờ giao" ? (
                  <Button size="small" type="primary" icon={<CheckOutlined />} onClick={() => { setRows((r) => r.map((x) => (x.id === g.id ? { ...x, status: "Đã giao" } : x))); message.success("Đã xác nhận giao, chờ đại lý xác nhận nhận quà"); }}>
                    Đã giao
                  </Button>
                ) : null,
            },
          ]}
        />
      </section>
    </>
  );
}
