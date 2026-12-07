"use client";

import {
  AlertOutlined,
  ArrowRightOutlined,
  DollarOutlined,
  GoldOutlined,
  QrcodeOutlined,
  SafetyCertificateOutlined,
  ShopOutlined,
} from "@ant-design/icons";
import { Button, Segmented, Table } from "antd";
import Link from "next/link";
import ExportButton from "@/components/cms/export-button";
import PageHeader from "@/components/cms/page-header";
import StatCard from "@/components/cms/stat-card";
import StatusTag from "@/components/status-tag";
import Mechanic from "@/components/cms/mechanic";
import { acc, dealer, dealers, kgProg, programs, scans, warranties } from "@/lib/mock";
import { dvn, fmt, vnd } from "@/lib/format";

const days = [42, 38, 51, 47, 55, 60, 33, 71, 76, 69, 82, 88, 64, 53];
const labels = Array.from({ length: 14 }, (_, i) => {
  const d = new Date(2026, 10, 19 + i);
  return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`;
});

export default function Dashboard() {
  const outer = scans.filter((s) => s.kind === "ngoài").length;
  const inner = scans.filter((s) => s.kind === "trong").length;
  const alerts = scans.filter((s) => s.result !== "Thành công");
  const total = acc.filter((a) => a.status === "Đã tích lũy").reduce((s, a) => s + a.kg, 0);
  const max = Math.max(...days);

  return (
    <>
      <PageHeader
        title={
          <>
            Xin chào, <span className="text-gradient">Admin THP</span>
          </>
        }
        sub="Hôm nay 02/12/2026 · đồng bộ Bravo lúc 09:55"
        extra={<ExportButton name="Tổng quan vận hành" />}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-[1.5fr_repeat(4,minmax(0,1fr))]">
        <div className="sm:col-span-2 xl:col-span-1">
          <StatCard hot label="Tiền thưởng dự kiến Q4" value={vnd(total * (kgProg().price ?? 0))} icon={<DollarOutlined />} hint="+12,4% so với tuần trước" />
        </div>
        <StatCard label="Khối lượng tích lũy" value={`${fmt(total)} kg`} icon={<GoldOutlined />} />
        <StatCard
          label="Thành viên đã duyệt"
          value={`${dealers.filter((d) => d.member === "Đã duyệt").length}/${dealers.length}`}
          icon={<ShopOutlined />}
        />
        <StatCard label="Quét ngoài / trong" value={`${outer} / ${inner}`} icon={<QrcodeOutlined />} />
        <StatCard label="Cảnh báo" value={alerts.length} icon={<AlertOutlined />} danger />
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-[1.6fr_1fr]">
        <section className="card-soft p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-base font-bold">Lượt quét mã ngoài theo ngày</h3>
              <p className="text-sm text-mut">Tăng khoảng 40% từ khi mở chương trình tích lũy kg</p>
            </div>
            <Segmented size="small" options={["14 ngày", "30 ngày", "Quý"]} />
          </div>
          <div className="mt-8 grid h-56 grid-cols-14 items-end gap-2">
            {days.map((v, i) => {
              const on = i === days.length - 1;
              return (
                <div key={i} className="group relative h-full">
                  <div
                    className={`absolute inset-x-0 bottom-0 rounded-t-lg transition-all ${
                      on ? "bg-gradient-to-t from-brand-900 to-brand-700 shadow-[var(--shadow-glow)]" : "bg-brand-500 group-hover:bg-brand-600"
                    }`}
                    style={{ height: `${(v / max) * 100}%` }}
                  >
                    <span className={`absolute -top-6 left-1/2 -translate-x-1/2 text-[11px] font-semibold ${on ? "text-brand-800" : "text-mut opacity-0 group-hover:opacity-100"}`}>
                      {v}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-2 grid grid-cols-14 gap-2 text-center text-[11px] text-mut">
            {labels.map((l, i) => (
              <span key={l} className={i % 2 ? "invisible sm:visible" : ""}>
                {l}
              </span>
            ))}
          </div>
        </section>

        <section className="card-soft p-6">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-base font-bold">Cảnh báo cần xử lý</h3>
            <Link href="/cms/reports" className="text-sm font-semibold text-brand-600">
              Xem báo cáo <ArrowRightOutlined />
            </Link>
          </div>
          <ul className="divide-y divide-line">
            {alerts.map((s) => (
              <li key={s.t + s.code} className="flex items-center justify-between gap-3 py-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className={`grid size-10 shrink-0 place-items-center rounded-xl ${
                      s.result === "Lệch vị trí" ? "bg-amber-50 text-amber-700" : "bg-red-50 text-red-600"
                    }`}
                  >
                    <AlertOutlined />
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold">
                      {s.code} · {dealer(s.dealer).store}
                    </div>
                    <div className="text-xs text-mut">
                      {s.t} · quét {s.kind}
                      {s.result === "Lệch vị trí" && ` · cách ${fmt(s.dist)} m`}
                    </div>
                  </div>
                </div>
                <StatusTag s={s.result} label={s.result === "Đã được sử dụng" ? "Quét trùng" : s.result} />
              </li>
            ))}
          </ul>
          <div className="mt-4 rounded-2xl bg-brand-gradient-soft p-4">
            <div className="flex items-center gap-3">
              <SafetyCertificateOutlined className="text-xl text-brand-600" />
              <div className="text-sm">
                <b>{warranties.length}</b> lượt kích hoạt bảo hành tuần này
              </div>
            </div>
          </div>
        </section>
      </div>

      <section className="card-soft mt-5 p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-base font-bold">Chương trình đang chạy</h3>
          <Link href="/cms/programs">
            <Button type="link">Tất cả chương trình</Button>
          </Link>
        </div>
        <Table
          rowKey="id"
          pagination={false}
          scroll={{ x: 640 }}
          dataSource={programs.filter((p) => p.status !== "Kết thúc")}
          columns={[
            { title: "Chương trình", dataIndex: "name", render: (v, p) => <Link href={`/cms/programs/${p.id}`} className="font-semibold text-ink hover:text-brand-600">{v}</Link> },
            { title: "Cách tính", render: (_, p) => <Mechanic p={p} /> },
            { title: "Thời gian", render: (_, p) => `${dvn(p.from)} – ${dvn(p.to)}` },
            { title: "Áp dụng", dataIndex: "target" },
            { title: "Trạng thái", dataIndex: "status", render: (s) => <StatusTag s={s} /> },
          ]}
        />
      </section>
    </>
  );
}
