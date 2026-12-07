"use client";

import { ArrowLeftOutlined, CheckOutlined, CloseOutlined, StopOutlined } from "@ant-design/icons";
import { App, Button, Descriptions, Empty, Switch, Table, Tabs, Tag } from "antd";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import ExportButton from "@/components/cms/export-button";
import Mechanic from "@/components/cms/mechanic";
import StatCard from "@/components/cms/stat-card";
import StatusTag from "@/components/status-tag";
import { acc, dealer, dealers, inTarget, kindName, ME, myMeters, prog, type Program } from "@/lib/mock";
import { dvn, fmt, vnd } from "@/lib/format";

const Tpl = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="rounded-2xl bg-brand-50/70 p-4 text-sm leading-relaxed">
    <b className="mb-1 block">{title}</b>
    {children}
  </div>
);
const V = ({ children }: { children: React.ReactNode }) => (
  <code className="rounded-md bg-amber-100 px-1.5 py-0.5 text-[12px] text-amber-800">{children}</code>
);

function KgReport({ p }: { p: Program }) {
  const valid = acc.filter((a) => a.status === "Đã tích lũy");
  const kg = valid.reduce((s, a) => s + a.kg, 0);
  const by: Record<string, { n: number; kg: number }> = {};
  valid.forEach((a) => {
    by[a.dealer] ??= { n: 0, kg: 0 };
    by[a.dealer].n++;
    by[a.dealer].kg += a.kg;
  });
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard label="KH tham gia" value={Object.keys(by).length} />
        <StatCard label="Mã đã ghi nhận" value={valid.length} />
        <StatCard label="Tổng khối lượng" value={`${fmt(kg)} kg`} />
        <StatCard hot label="Tiền thưởng dự kiến" value={vnd(kg * (p.price ?? 0))} />
      </div>
      <div>
        <h4 className="mb-3 font-bold">Tiền thưởng dự kiến theo cửa hàng</h4>
        <Table
          rowKey={(r) => r}
          pagination={false}
          dataSource={Object.keys(by)}
          scroll={{ x: 640 }}
          columns={[
            { title: "Cửa hàng", render: (k) => dealer(k).store },
            { title: "Loại", render: (k) => <StatusTag s={dealer(k).type} /> },
            { title: "Số mã", align: "right", render: (k) => by[k].n },
            { title: "Khối lượng", align: "right", render: (k) => `${fmt(by[k].kg)} kg` },
            { title: "Tiền thưởng", align: "right", render: (k) => <b className="text-brand-600">{vnd(by[k].kg * (p.price ?? 0))}</b> },
          ]}
        />
      </div>
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h4 className="font-bold">Ghi nhận theo mã cuộn</h4>
          <ExportButton name="Báo cáo tiền thưởng dự kiến" />
        </div>
        <Table
          rowKey={(r) => r.code + r.dealer}
          pagination={false}
          dataSource={acc}
          scroll={{ x: 760 }}
          columns={[
            { title: "Thời gian quét", dataIndex: "t" },
            { title: "Mã cuộn", dataIndex: "code", render: (v) => <b>{v}</b> },
            { title: "Cửa hàng", dataIndex: "dealer", render: (v) => dealer(v).store },
            { title: "Kg", dataIndex: "kg", align: "right", render: fmt },
            { title: "Trạng thái", dataIndex: "status", render: (v) => <StatusTag s={v} /> },
            { title: "Cập nhật", dataIndex: "upd", render: (v) => v ?? "—" },
          ]}
        />
      </div>
    </div>
  );
}

export default function ProgramDetail() {
  const { id } = useParams<{ id: string }>();
  const { message } = App.useApp();
  const base = prog(id);
  const [p, setP] = useState(base);

  if (!p)
    return (
      <div className="card-soft p-10">
        <Empty description="Không tìm thấy chương trình">
          <Link href="/cms/programs"><Button type="primary">Về danh sách</Button></Link>
        </Empty>
      </div>
    );

  const setStatus = (status: Program["status"]) => {
    setP({ ...p, status, show: status === "Đã duyệt" ? true : p.show });
    message.success(`Chương trình ${status.toLowerCase()}`);
  };
  const meters = (c: string) => (p.result && c === ME ? p.result : myMeters(c));
  const targets = dealers.filter((d) => inTarget(p, d.code));

  const items = [
    {
      key: "info",
      label: "Thông tin chung",
      children: (
        <>
          <Descriptions
            column={{ xs: 1, md: 2, xl: 3 }}
            items={[
              { label: "Mã", children: <b>{p.id}</b> },
              { label: "Cách tính", children: <Mechanic p={p} />, span: 2 },
              { label: "Trạng thái", children: <StatusTag s={p.status} /> },
              { label: p.kind === "kg" ? "Kỳ bán hàng" : "Thời gian", children: `${dvn(p.from)} – ${dvn(p.to)}` },
              ...(p.deadline ? [{ label: "Hạn chót quét mã", children: dvn(p.deadline) }] : []),
              ...(p.price ? [{ label: "Tiền thưởng/kg", children: vnd(p.price) }] : []),
              ...(p.dist ? [{ label: "Khoảng cách quét cho phép", children: `${fmt(p.dist)} m` }] : []),
              ...(p.reg ? [{ label: "Thời gian đăng ký", children: p.reg }] : []),
              ...(p.pts ? [{ label: "Điểm mỗi lượt / trần", children: `${p.pts} / ${p.cap} điểm` }] : []),
            ]}
          />
          <p className="mt-4 rounded-xl bg-slate-50 px-4 py-3 text-sm text-mut">
            {p.status === "Đã duyệt"
              ? "Đã duyệt: chỉ sửa được tên và phần hiển thị."
              : p.status === "Bản nháp"
                ? "Chỉ duyệt được khi đủ thông tin bắt buộc, có ít nhất 1 giá trị thuộc tính và 1 cửa hàng áp dụng."
                : "Không sửa, không xoá."}
          </p>
        </>
      ),
    },
    {
      key: "cond",
      label: "Điều kiện sản phẩm",
      children: p.attrs ? (
        <div className="divide-y divide-line">
          {Object.entries(p.attrs).map(([k, v]) => (
            <div key={k} className="flex flex-wrap items-center justify-between gap-3 py-4">
              <div>
                <b>{k}</b>
                <div className="text-sm text-mut">Cuộn phải khớp toàn bộ thuộc tính đã chọn</div>
              </div>
              <div className="flex flex-wrap gap-2">
                {v.map((x) => (
                  <Tag key={x} color="blue" className="rounded-full px-3 py-0.5">{x}</Tag>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-mut">Áp dụng mọi cuộn có mã QR trong.</p>
      ),
    },
    {
      key: "target",
      label: "Cửa hàng áp dụng",
      children: (
        <>
          <p className="mb-3 text-sm text-mut">
            {p.target} · {targets.length} cửa hàng · {p.kind === "met" ? "đại lý phải bấm đăng ký" : "tự động tham gia, không cần đăng ký"}
          </p>
          <Table
            rowKey="code"
            pagination={false}
            dataSource={targets}
            columns={[
              { title: "Mã KH", dataIndex: "code" },
              { title: "Cửa hàng", dataIndex: "store" },
              { title: "Loại đại lý", dataIndex: "type", render: (v) => <StatusTag s={v} /> },
              { title: "Thành viên", dataIndex: "member", render: (v) => <StatusTag s={v} /> },
            ]}
          />
        </>
      ),
    },
    ...(p.kind === "met"
      ? [
          {
            key: "tiers",
            label: "Các mức & quà",
            children: (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
                {p.tiers!.map((t, i) => (
                  <div key={t.m} className="relative overflow-hidden rounded-2xl border border-line p-5">
                    <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-brand-400 to-cyan-brand" style={{ opacity: 0.4 + i * 0.2 }} />
                    <div className="text-xs font-semibold text-mut">MỨC {i + 1}</div>
                    <div className="mt-1 text-2xl font-extrabold text-brand-600">{fmt(t.m)} m</div>
                    <div className="mt-2 font-semibold">{t.gift}</div>
                    <div className="text-sm text-mut">Số lượng: {t.qty}</div>
                  </div>
                ))}
              </div>
            ),
          },
          {
            key: "reg",
            label: "Danh sách đăng ký",
            children: (
              <>
                <Table
                  rowKey={(r) => r}
                  pagination={false}
                  dataSource={p.registered}
                  columns={[
                    { title: "Mã KH", render: (c) => c },
                    { title: "Cửa hàng", render: (c) => dealer(c).store },
                    { title: "SĐT", render: (c) => dealer(c).phone },
                    { title: "Kết quả", align: "right", render: (c) => `${fmt(meters(c))} m` },
                  ]}
                />
                <div className="mt-4"><ExportButton name={`Danh sách đăng ký ${p.id}`} /></div>
              </>
            ),
          },
        ]
      : []),
    {
      key: "display",
      label: "Hiển thị & thông báo",
      children: (
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-4 rounded-2xl border border-line p-4">
            <div>
              <b>Hiển thị chương trình trên app</b>
              <div className="text-sm text-mut">Tắt thì đại lý không thấy chương trình</div>
            </div>
            <Switch checked={p.show} onChange={(v) => setP({ ...p, show: v })} />
          </div>
          {p.kind === "kg" && (
            <div className="grid gap-3 md:grid-cols-3">
              <Tpl title="Ghi nhận tích lũy">
                Chúc mừng! Cuộn <V>[:Mã cuộn:]</V> được cộng <V>[:Khối lượng cuộn:]</V> kg. Tổng <V>[:Tổng khối lượng:]</V> kg, thưởng dự kiến <V>[:Tiền thưởng dự kiến:]</V>.
              </Tpl>
              <Tpl title="Trừ tích lũy">
                Cuộn <V>[:Mã cuộn:]</V> bán cho công trình, trừ <V>[:Khối lượng cuộn:]</V> kg. Còn <V>[:Tổng khối lượng:]</V> kg.
              </Tpl>
              <Tpl title="Chuyển tích lũy (gửi C1)">
                Cuộn <V>[:Mã cuộn:]</V> đã được đại lý cấp 2 quét nhận, chuyển <V>[:Khối lượng cuộn:]</V> kg.
              </Tpl>
            </div>
          )}
        </div>
      ),
    },
    ...(p.status !== "Bản nháp" && p.kind !== "diem"
      ? [
          {
            key: "rep",
            label: "Báo cáo",
            children:
              p.kind === "kg" ? (
                <KgReport p={p} />
              ) : (
                <Table
                  rowKey={(r) => r}
                  pagination={false}
                  dataSource={p.registered}
                  columns={[
                    { title: "Cửa hàng", render: (c) => dealer(c).store },
                    { title: "Kết quả", align: "right", render: (c) => `${fmt(meters(c))} m` },
                    {
                      title: "Mức đạt",
                      render: (c) => {
                        const t = [...p.tiers!].reverse().find((t) => meters(c) >= t.m);
                        return t ? <StatusTag s="Hoàn thành" label={`${fmt(t.m)} m`} /> : <StatusTag s="Bản nháp" label="Chưa đạt" />;
                      },
                    },
                  ]}
                />
              ),
          },
        ]
      : []),
  ];

  return (
    <>
      <Link href="/cms/programs" className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-mut hover:text-brand-600">
        <ArrowLeftOutlined /> Danh sách chương trình
      </Link>
      <div className="bg-ocean ring-deco relative mb-6 overflow-hidden rounded-3xl p-6 text-white md:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-sm text-white/90">{kindName[p.kind]} · {p.target}</div>
            <h1 className="mt-1 text-2xl font-extrabold tracking-tight md:text-3xl">{p.name}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
              <span className="rounded-full border border-white/30 bg-white/20 px-3 py-0.5 text-xs font-semibold">{p.status}</span>
              <span className="text-white/90">{dvn(p.from)} – {dvn(p.to)}</span>
            </div>
          </div>
          <div className="relative z-10 flex gap-2">
            {p.status === "Bản nháp" && (
              <>
                <Button ghost icon={<CloseOutlined />} onClick={() => setStatus("Từ chối")}>Từ chối</Button>
                <Button className="border-0 bg-white font-semibold text-brand-700" icon={<CheckOutlined />} onClick={() => setStatus("Đã duyệt")}>Duyệt</Button>
              </>
            )}
            {p.status === "Đã duyệt" && <Button ghost icon={<StopOutlined />} onClick={() => setStatus("Kết thúc")}>Kết thúc sớm</Button>}
          </div>
        </div>
      </div>
      <section className="card-soft px-6 pb-6">
        <Tabs items={items} />
      </section>
    </>
  );
}
