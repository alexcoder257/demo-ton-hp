"use client";

import { EnvironmentOutlined, LockOutlined, SearchOutlined, UnlockOutlined, UserAddOutlined } from "@ant-design/icons";
import { App, Button, Descriptions, Drawer, Input, Segmented, Table, Timeline } from "antd";
import Link from "next/link";
import { useMemo, useState } from "react";
import ExportButton from "@/components/cms/export-button";
import PageHeader from "@/components/cms/page-header";
import StatusTag from "@/components/status-tag";
import { dealers as seed, registrations, type Dealer } from "@/lib/mock";

const FILTERS = ["Tất cả", "Đã duyệt", "Đã khoá"];

export default function DealersPage() {
  const { message } = App.useApp();
  const [rows, setRows] = useState<Dealer[]>(seed);
  const [f, setF] = useState("Tất cả");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<Dealer | null>(null);

  const data = useMemo(
    () =>
      rows.filter(
        (d) =>
          (f === "Tất cả" || d.member === f) &&
          `${d.code} ${d.store} ${d.phone}`.toLowerCase().includes(q.toLowerCase()),
      ),
    [rows, f, q],
  );

  const setMember = (code: string, member: Dealer["member"]) => {
    setRows((r) => r.map((d) => (d.code === code ? { ...d, member } : d)));
    setOpen(null);
    message.success(member === "Đã khoá" ? "Đã khoá tài khoản, đại lý không quét được nữa" : "Đã mở khoá tài khoản");
  };

  return (
    <>
      <PageHeader
        title="Đại lý"
        sub="Đại lý đã được duyệt từ đăng ký trên Web App. Khoá tài khoản thì đại lý không quét mã, không nhận thưởng được nữa."
        extra={
          <>
            <Link href="/cms/members">
              <Button type="primary" icon={<UserAddOutlined />}>{registrations.length} đăng ký chờ duyệt</Button>
            </Link>
            <ExportButton name="Danh sách đại lý" />
          </>
        }
      />
      <section className="card-soft p-5">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <Input
            allowClear
            prefix={<SearchOutlined className="text-mut" />}
            placeholder="Tìm tên, mã, SĐT…"
            className="max-w-xs"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <Segmented
            value={f}
            onChange={(v) => setF(v as string)}
            options={FILTERS.map((x) => ({
              value: x,
              label: x === "Tất cả" ? x : `${x} · ${rows.filter((d) => d.member === x).length}`,
            }))}
          />
        </div>
        <Table
          rowKey="code"
          dataSource={data}
          scroll={{ x: 900 }}
          pagination={{ pageSize: 10, hideOnSinglePage: true }}
          onRow={(r) => ({ onClick: () => setOpen(r), className: "cursor-pointer" })}
          columns={[
            { title: "Mã KH", dataIndex: "code", render: (v) => <b>{v}</b> },
            { title: "Tên cửa hàng", dataIndex: "store", render: (v, d) => <div><div className="font-semibold">{v}</div><div className="text-xs text-mut">{d.owner}</div></div> },
            { title: "SĐT đăng nhập", dataIndex: "phone" },
            { title: "Địa chỉ", dataIndex: "addr", ellipsis: true },
            { title: "Loại", dataIndex: "type", render: (v) => <StatusTag s={v} /> },
            { title: "Duyệt ngày", dataIndex: "first" },
            { title: "Trạng thái", dataIndex: "member", render: (v) => <StatusTag s={v === "Đã duyệt" ? "Hoạt động" : v} /> },
          ]}
        />
      </section>

      <Drawer
        open={!!open}
        onClose={() => setOpen(null)}
        size={520}
        title={open?.store}
        footer={
          open?.member === "Đã duyệt" ? (
            <div className="flex justify-end">
              <Button danger icon={<LockOutlined />} onClick={() => setMember(open.code, "Đã khoá")}>Khoá tài khoản</Button>
            </div>
          ) : open?.member === "Đã khoá" ? (
            <div className="flex justify-end">
              <Button type="primary" icon={<UnlockOutlined />} onClick={() => setMember(open.code, "Đã duyệt")}>Mở khoá</Button>
            </div>
          ) : null
        }
      >
        {open && (
          <div className="space-y-6">
            <div className="bg-ocean ring-deco relative overflow-hidden rounded-2xl p-5 text-white">
              <div className="text-sm text-white/90">{open.code} · Đại lý {open.type}</div>
              <div className="mt-1 text-xl font-bold">{open.store}</div>
              <div className="mt-3"><span className="rounded-full border border-white/30 bg-white/20 px-3 py-0.5 text-xs font-semibold">{open.member === "Đã duyệt" ? "Hoạt động" : open.member}</span></div>
            </div>
            <Descriptions
              column={2}
              size="small"
              items={[
                { label: "Chủ cửa hàng", children: open.owner },
                { label: "SĐT đăng nhập", children: open.phone },
                { label: "Khu vực", children: open.region },
                { label: "Duyệt ngày", children: open.first },
                { label: "Tọa độ", children: open.geo || "Chưa có", span: 2 },
                { label: "Bán kính cho phép", children: "1.000 m" },
                { label: "Địa chỉ", children: open.addr, span: 2 },
              ]}
            />
            <div className="grid h-36 place-items-center rounded-2xl bg-brand-gradient-soft text-brand-600">
              <span className="flex items-center gap-2 text-sm font-semibold"><EnvironmentOutlined /> Bản đồ vị trí cửa hàng</span>
            </div>
            <div>
              <h4 className="mb-3 font-bold">Lịch sử tài khoản</h4>
              <Timeline
                items={[
                  { color: "blue", content: <><b>Đăng ký trên Web App</b><div className="text-xs text-mut">{open.reg} · SĐT {open.phone}</div></> },
                  { color: "green", content: <><b>Admin duyệt, tạo đại lý {open.code}</b><div className="text-xs text-mut">{open.first} · admin.thp</div></> },
                  ...(open.member === "Đã khoá" ? [{ color: "red", content: <><b>Khoá tài khoản</b><div className="text-xs text-mut">15/11/2026 · admin.thp · quét trùng nhiều lần</div></> }] : []),
                ]}
              />
            </div>
          </div>
        )}
      </Drawer>
    </>
  );
}
