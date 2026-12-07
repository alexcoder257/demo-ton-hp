"use client";

import {
  CheckOutlined,
  CloseOutlined,
  EnvironmentOutlined,
  IdcardOutlined,
  PictureOutlined,
  ShopOutlined,
  UserAddOutlined,
  WarningOutlined,
} from "@ant-design/icons";
import { Alert, App, Button, Descriptions, Drawer, Empty, Input, Modal, Select, Switch, Table } from "antd";
import { useState } from "react";
import PageHeader from "@/components/cms/page-header";
import StatCard from "@/components/cms/stat-card";
import StatusTag from "@/components/status-tag";
import { dealer, dealers, groups, registrations as seed, termsText, users, type Registration } from "@/lib/mock";
import { fmt } from "@/lib/format";

const FAR = 1000;
const flagged = (r: Registration) => r.dist > FAR || !!r.dup;

const RULES = [
  ["gps", "Bắt buộc bật định vị khi đăng ký và quét", "Vị trí lúc đăng ký được so với địa chỉ khai báo, và trở thành toạ độ cửa hàng khi duyệt"],
  ["cccd", "Yêu cầu ảnh CCCD chủ cửa hàng", "Dùng để phát hiện một người đăng ký nhiều cửa hàng"],
  ["shop", "Yêu cầu ảnh mặt tiền cửa hàng", "Giúp xác minh cửa hàng có thật mà không cần gọi điện"],
  ["selfGeo", "Cho đại lý tự sửa vị trí cửa hàng", "Tắt: chỉ admin sửa toạ độ, tránh gian lận khoảng cách khi quét"],
] as const;

export default function MembersPage() {
  const { message } = App.useApp();
  const [rows, setRows] = useState<Registration[]>(seed);
  const [open, setOpen] = useState<Registration | null>(null);
  const [reject, setReject] = useState(false);
  const [rules, setRules] = useState<Record<string, boolean>>({ gps: true, cccd: true, shop: true, selfGeo: false });

  const nextCode = `CT33007${String(10 + seed.length - rows.length).padStart(2, "0")}`;
  const done = (msg: string) => {
    setRows((x) => x.filter((r) => r.id !== open?.id));
    setOpen(null);
    message.success(msg);
  };

  return (
    <>
      <PageHeader
        title="Duyệt đăng ký đại lý"
        sub="Đại lý tự đăng ký trên Web App. Admin kiểm tra và duyệt thì hệ thống tạo đại lý (sinh mã), đại lý mới quét mã và nhận thưởng được."
      />

      <div className="mb-5 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard hot label="Đang chờ duyệt" value={rows.length} icon={<UserAddOutlined />} />
        <StatCard label="Hợp lệ, duyệt được ngay" value={rows.filter((r) => !flagged(r)).length} icon={<CheckOutlined />} />
        <StatCard danger label="Lệch vị trí > 1 km" value={rows.filter((r) => r.dist > FAR).length} icon={<EnvironmentOutlined />} />
        <StatCard danger label="Trùng tài khoản đã có" value={rows.filter((r) => r.dup).length} icon={<WarningOutlined />} />
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.6fr_1fr]">
        <section className="card-soft p-5">
          <h3 className="mb-4 text-base font-bold">Hàng chờ đăng ký</h3>
          <Table
            rowKey="id"
            pagination={false}
            scroll={{ x: 760 }}
            dataSource={rows}
            locale={{ emptyText: <Empty description="Không còn đăng ký nào chờ duyệt" /> }}
            onRow={(r) => ({ onClick: () => setOpen(r), className: "cursor-pointer" })}
            columns={[
              { title: "Thời gian", dataIndex: "t" },
              { title: "Cửa hàng", render: (_, r) => <div><b>{r.store}</b><div className="text-xs text-mut">{r.owner} · {r.phone}</div></div> },
              { title: "Khu vực", dataIndex: "region" },
              {
                title: "Kiểm tra",
                render: (_, r) => (
                  <div className="flex flex-col items-start gap-1">
                    {r.dist > FAR ? <StatusTag s="Lệch vị trí" label={`Lệch ${fmt(r.dist)} m`} /> : <StatusTag s="Thành công" label="Vị trí khớp" />}
                    {r.dup && <StatusTag s="Trùng tài khoản" label={`Trùng ${r.dup}`} />}
                  </div>
                ),
              },
              { title: "", render: (_, r) => <Button size="small" type="primary" onClick={(e) => { e.stopPropagation(); setOpen(r); }}>Xem & duyệt</Button> },
            ]}
          />
        </section>

        <section className="card-soft p-6">
          <h3 className="text-base font-bold">Yêu cầu khi đăng ký</h3>
          <div className="divide-y divide-line">
            {RULES.map(([k, t, d]) => (
              <div key={k} className="flex items-center justify-between gap-4 py-4">
                <div>
                  <div className="font-semibold">{t}</div>
                  <div className="text-sm text-mut">{d}</div>
                </div>
                <Switch checked={rules[k]} aria-label={t} onChange={(v) => { setRules((x) => ({ ...x, [k]: v })); message.success("Đã lưu"); }} />
              </div>
            ))}
          </div>
          <label className="mt-2 mb-1.5 block text-sm font-semibold text-mut">Điều khoản đại lý (hiện ở bước cuối khi đăng ký)</label>
          <Input.TextArea rows={4} defaultValue={termsText} showCount maxLength={65500} />
          <Button type="primary" className="mt-6" onClick={() => message.success("Đã lưu điều khoản")}>Lưu</Button>
        </section>
      </div>

      <Drawer
        open={!!open}
        onClose={() => setOpen(null)}
        size={540}
        title={open ? `Đăng ký ${open.id}` : ""}
        footer={
          <div className="flex justify-end gap-2">
            <Button danger icon={<CloseOutlined />} onClick={() => setReject(true)}>Từ chối</Button>
            <Button type="primary" icon={<CheckOutlined />} onClick={() => done(`Đã duyệt. Tạo đại lý ${nextCode}, đại lý nhận SMS và dùng được app`)}>
              Duyệt & tạo đại lý
            </Button>
          </div>
        }
      >
        {open && (
          <div className="space-y-6">
            <div>
              <h4 className="mb-3 font-bold">1. Thông tin đại lý khai báo</h4>
              <Descriptions
                column={1}
                size="small"
                bordered
                items={[
                  { label: "Tên cửa hàng", children: open.store },
                  { label: "Chủ cửa hàng", children: open.owner },
                  { label: "SĐT (đã xác thực OTP)", children: open.phone },
                  { label: "Địa chỉ", children: open.addr },
                ]}
              />
              <div className="mt-3 grid grid-cols-2 gap-3">
                {[["Ảnh CCCD", <IdcardOutlined key="i" />], ["Ảnh mặt tiền cửa hàng", <ShopOutlined key="s" />]].map(([t, icon]) => (
                  <div key={t as string} className="grid h-24 place-items-center rounded-2xl bg-slate-100 text-sm font-semibold text-slate-600">
                    <span className="flex items-center gap-2">{icon} {t} <PictureOutlined /></span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="mb-3 font-bold">2. Kiểm tra</h4>
              <div className="grid h-28 place-items-center rounded-2xl bg-brand-gradient-soft text-sm font-semibold text-brand-700">
                <span className="flex items-center gap-2"><EnvironmentOutlined /> Bản đồ: vị trí GPS lúc đăng ký và địa chỉ khai báo</span>
              </div>
              <div className="mt-3 space-y-3">
                {open.dist > FAR ? (
                  <Alert type="error" showIcon title={`Vị trí lúc đăng ký cách địa chỉ khai báo ${fmt(open.dist)} m`} description="Có thể đại lý đăng ký khi không ở cửa hàng. Gọi xác minh, hoặc yêu cầu đăng ký lại tại cửa hàng." />
                ) : (
                  <Alert type="success" showIcon title={`Vị trí khớp địa chỉ khai báo (cách ${fmt(open.dist)} m)`} />
                )}
                {open.dup ? (
                  <Alert
                    type="error"
                    showIcon
                    title={`SĐT trùng đại lý ${open.dup} · ${dealer(open.dup).store} (${dealer(open.dup).member.toLowerCase()})`}
                    description="Có thể là đại lý đã bị khoá đăng ký lại bằng tên cửa hàng khác. Nên từ chối nếu không có lý do hợp lệ."
                  />
                ) : (
                  <Alert type="success" showIcon title="Không trùng SĐT hoặc CCCD với đại lý nào" />
                )}
              </div>
            </div>

            <div>
              <h4 className="mb-1 font-bold">3. Phân loại khi duyệt</h4>
              <p className="mb-3 text-sm text-mut">Mã đại lý tự sinh: <b className="text-ink">{nextCode}</b> · toạ độ cửa hàng chốt theo vị trí GPS lúc đăng ký</p>
              <div className="grid grid-cols-2 gap-3">
                <label className="block"><span className="mb-1 block text-xs font-semibold text-mut">Loại đại lý</span><Select className="w-full" defaultValue="C2" options={[{ value: "C2", label: "Cấp 2" }, { value: "C1", label: "Cấp 1" }]} /></label>
                <label className="block"><span className="mb-1 block text-xs font-semibold text-mut">Nhóm khách hàng</span><Select className="w-full" defaultValue={open.region === "Miền Trung" ? "Nhóm KH miền Trung" : "Nhóm KH miền Bắc"} options={groups.map((g) => ({ value: g.name }))} /></label>
                <label className="block"><span className="mb-1 block text-xs font-semibold text-mut">Lấy hàng từ đại lý cấp 1</span><Select className="w-full" allowClear placeholder="Không bắt buộc" options={dealers.filter((d) => d.type === "C1").map((d) => ({ value: d.code, label: d.store }))} /></label>
                <label className="block"><span className="mb-1 block text-xs font-semibold text-mut">NVKD phụ trách</span><Select className="w-full" allowClear placeholder="Chọn NVKD" options={users.filter((u) => u.role === "NV kinh doanh").map((u) => ({ value: u.email, label: u.name }))} /></label>
              </div>
            </div>
          </div>
        )}
      </Drawer>

      <Modal
        title="Từ chối đăng ký"
        open={reject}
        okText="Từ chối & gửi SMS"
        okButtonProps={{ danger: true }}
        cancelText="Huỷ"
        onCancel={() => setReject(false)}
        onOk={() => { setReject(false); done("Đã từ chối, đại lý nhận SMS kèm lý do"); }}
      >
        <Select
          className="mt-2 w-full"
          defaultValue={open?.dup ? "Trùng tài khoản đại lý đã có" : "Vị trí đăng ký không khớp cửa hàng"}
          options={["Vị trí đăng ký không khớp cửa hàng", "Trùng tài khoản đại lý đã có", "Không xác minh được cửa hàng", "Ảnh CCCD / cửa hàng không hợp lệ"].map((v) => ({ value: v }))}
        />
        <Input.TextArea className="mt-3" rows={3} placeholder="Ghi chú thêm (gửi kèm SMS)" />
      </Modal>
    </>
  );
}
