"use client";

import { CrownFilled, PlusOutlined } from "@ant-design/icons";
import { App, Button, Table } from "antd";
import PageHeader from "@/components/cms/page-header";
import StatusTag from "@/components/status-tag";
import { dealer, dealers, ME, points, ptx, rewards, tierOf, tiers } from "@/lib/mock";
import { fmt } from "@/lib/format";

const rankOf = (c: string) => (c === ME ? points.rank : c === "CT8900032" ? 620 : 180);
const availOf = (c: string) => (c === ME ? points.use : c === "CT8900032" ? 420 : 180);

export default function LoyaltyPage() {
  const { message } = App.useApp();
  return (
    <>
      <PageHeader
        title="Loyalty & hạng thành viên"
        sub="Hạng xét lại theo chu kỳ 90 ngày. Không duy trì được hạng thì giữ điểm, reset hoặc trừ điểm theo cấu hình."
        extra={<Button icon={<PlusOutlined />} onClick={() => message.info("Đã mở form thêm thành viên")}>Thêm thành viên</Button>}
      />
      <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {tiers.map((t) => (
          <div key={t.name} className="ring-deco relative flex min-h-36 flex-col justify-between overflow-hidden rounded-2xl p-5 text-white shadow-[var(--shadow-soft)]" style={{ background: `linear-gradient(135deg, ${t.from}, ${t.to})` }}>
            <div>
              <div className="flex items-center gap-2 text-lg font-bold"><CrownFilled /> {t.name}</div>
              <div className="text-sm text-white/90">Từ {fmt(t.min)} điểm · hệ số ×{t.rate}</div>
            </div>
            <div className="text-sm text-white/90">{t.ben}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.4fr_1fr]">
        <section className="card-soft p-5">
          <h3 className="mb-4 text-base font-bold">Thành viên</h3>
          <Table
            rowKey="code"
            pagination={false}
            scroll={{ x: 600 }}
            dataSource={dealers.filter((d) => d.member === "Đã duyệt")}
            columns={[
              { title: "Cửa hàng", dataIndex: "store", render: (v, d) => <div><b>{v}</b><div className="text-xs text-mut">{d.code}</div></div> },
              { title: "Hạng", render: (_, d) => { const t = tierOf(rankOf(d.code)); return <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold text-white" style={{ background: `linear-gradient(90deg, ${t.from}, ${t.to})` }}><CrownFilled /> {t.name}</span>; } },
              { title: "Điểm xét hạng", align: "right", render: (_, d) => fmt(rankOf(d.code)) },
              { title: "Điểm khả dụng", align: "right", render: (_, d) => <b>{fmt(availOf(d.code))}</b> },
            ]}
          />
        </section>
        <section className="card-soft p-5">
          <h3 className="mb-4 text-base font-bold">Đổi điểm lấy quà</h3>
          <div className="space-y-3">
            {rewards.map((r) => (
              <div key={r.id} className="flex items-center gap-4 rounded-2xl border border-line p-4">
                <span className="grid size-12 place-items-center rounded-xl bg-gradient-to-br from-amber-600 to-orange-700 text-xl text-white">🎁</span>
                <div className="min-w-0 flex-1">
                  <b className="block truncate">{r.name}</b>
                  <span className="text-sm text-mut">Còn {r.left} · tối đa {r.lim}/thành viên</span>
                </div>
                <b className="text-brand-600">{fmt(r.pts)} điểm</b>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="card-soft mt-5 p-5">
        <h3 className="mb-4 text-base font-bold">Báo cáo giao dịch điểm</h3>
        <Table
          rowKey={(r) => r.t + r.dealer}
          pagination={false}
          scroll={{ x: 860 }}
          dataSource={ptx}
          columns={[
            { title: "Thời gian", dataIndex: "t" },
            { title: "Cửa hàng", dataIndex: "dealer", render: (v) => dealer(v).store },
            { title: "Loại", dataIndex: "type", render: (v) => <StatusTag s={v} /> },
            { title: "Chương trình", dataIndex: "prog" },
            { title: "Mô tả", dataIndex: "desc" },
            { title: "Điểm khả dụng", dataIndex: "use", align: "right", render: (v) => <b className={v > 0 ? "text-emerald-700" : "text-red-600"}>{v > 0 ? "+" : ""}{v}</b> },
            { title: "Điểm hạng", dataIndex: "rank", align: "right", render: (v) => `+${v}` },
          ]}
        />
      </section>
    </>
  );
}
