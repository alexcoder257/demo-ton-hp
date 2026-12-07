"use client";

import { Table } from "antd";
import ExportButton from "@/components/cms/export-button";
import PageHeader from "@/components/cms/page-header";
import StatusTag from "@/components/status-tag";
import { dealer, products, warranties } from "@/lib/mock";

export default function WarrantyPage() {
  return (
    <>
      <PageHeader title="Kích hoạt bảo hành" sub="Đại lý nhập trên app, hệ thống gửi SMS cho người mua qua tổng đài" extra={<ExportButton name="Báo cáo kích hoạt bảo hành" />} />
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.6fr_1fr]">
        <section className="card-soft p-5">
          <h3 className="mb-4 text-base font-bold">Báo cáo kích hoạt</h3>
          <Table
            rowKey="t"
            pagination={false}
            scroll={{ x: 700 }}
            dataSource={warranties}
            columns={[
              { title: "Thời gian", dataIndex: "t" },
              { title: "Đại lý", dataIndex: "dealer", render: (v) => dealer(v).store },
              { title: "Người mua", render: (_, w) => <div><b>{w.buyer}</b><div className="text-xs text-mut">{w.phone}</div></div> },
              { title: "Sản phẩm", render: (_, w) => w.items.map((i) => <div key={i.prod}>{i.prod}</div>) },
              { title: "SMS", render: () => <StatusTag s="Đã gửi" /> },
            ]}
          />
        </section>
        <section className="card-soft p-5">
          <h3 className="mb-4 text-base font-bold">Số năm bảo hành theo loại SP</h3>
          <div className="space-y-3">
            {products.map((p) => (
              <div key={p.name} className="rounded-2xl border border-line p-4">
                <b>{p.name}</b>
                <div className="mt-3 grid grid-cols-2 gap-3 text-center">
                  <div className="rounded-xl bg-brand-50 py-2"><div className="text-xl font-extrabold text-brand-600">{p.fade ? `${p.fade} năm` : "—"}</div><div className="text-xs text-mut">Phai màu</div></div>
                  <div className="rounded-xl bg-cyan-50 py-2"><div className="text-xl font-extrabold text-cyan-700">{p.rust} năm</div><div className="text-xs text-mut">Ăn mòn thủng</div></div>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-mut">Số năm là mẫu, THP cung cấp số thật.</p>
        </section>
      </div>
    </>
  );
}
