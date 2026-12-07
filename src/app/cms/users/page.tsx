"use client";

import { CheckCircleFilled, MinusOutlined, PlusOutlined } from "@ant-design/icons";
import { App, Avatar, Button, Form, Input, Modal, Select, Table } from "antd";
import { useState } from "react";
import PageHeader from "@/components/cms/page-header";
import StatusTag from "@/components/status-tag";
import { users as seed } from "@/lib/mock";

const PERM = ["Đại lý", "Chương trình", "Duyệt chương trình", "Cuộn công trình", "Báo cáo", "Nội dung", "Quét QR (NVKD)"];
const RP: Record<string, number[]> = {
  Admin: [1, 1, 0, 1, 1, 1, 0],
  "Cấp duyệt": [0, 1, 1, 0, 1, 0, 0],
  "NV kinh doanh": [0, 0, 0, 0, 0, 0, 1],
};

export default function UsersPage() {
  const { message } = App.useApp();
  const [rows, setRows] = useState(seed);
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();

  return (
    <>
      <PageHeader
        title="Tài khoản & phân quyền"
        sub="Tài khoản CMS: Admin, Cấp duyệt, NV kinh doanh. THP tự tạo, đăng nhập bằng email"
        extra={<Button type="primary" icon={<PlusOutlined />} onClick={() => setOpen(true)}>Thêm tài khoản</Button>}
      />
      <section className="card-soft mb-5 p-5">
        <Table
          rowKey="email"
          pagination={false}
          scroll={{ x: 640 }}
          dataSource={rows}
          columns={[
            { title: "Tài khoản", dataIndex: "email", render: (v, u) => <span className="flex items-center gap-3"><Avatar className="bg-brand-gradient">{u.name[0]}</Avatar><span><b className="block">{u.name}</b><span className="text-xs text-mut">{v}</span></span></span> },
            { title: "Vai trò", dataIndex: "role" },
            { title: "Trạng thái", dataIndex: "active", render: (v) => <StatusTag s={v ? "Hoạt động" : "Ngưng"} /> },
          ]}
        />
      </section>
      <section className="card-soft p-5">
        <h3 className="mb-4 text-base font-bold">Ma trận quyền</h3>
        <Table
          rowKey={(r) => r}
          pagination={false}
          scroll={{ x: 900 }}
          dataSource={Object.keys(RP)}
          columns={[
            { title: "Vai trò", fixed: "left", render: (r) => <b>{r}</b> },
            ...PERM.map((p, i) => ({
              title: p,
              align: "center" as const,
              render: (r: string) => (RP[r][i] ? <CheckCircleFilled className="text-lg text-brand-600" /> : <MinusOutlined className="text-slate-300" />),
            })),
          ]}
        />
      </section>
      <Modal
        title="Thêm tài khoản"
        open={open}
        onCancel={() => setOpen(false)}
        okText="Tạo tài khoản"
        cancelText="Huỷ"
        onOk={() => form.validateFields().then((v) => { setRows((r) => [{ email: v.email, name: v.name || "—", role: v.role, active: true }, ...r]); setOpen(false); form.resetFields(); message.success("Đã tạo tài khoản, không cần gửi vendor"); })}
      >
        <Form form={form} layout="vertical" className="pt-2" initialValues={{ role: "NV kinh doanh" }}>
          <Form.Item name="email" label="Email" rules={[{ required: true, type: "email", message: "Email chưa hợp lệ" }]}><Input placeholder="nvkd03@demo.vn" /></Form.Item>
          <Form.Item name="name" label="Họ tên"><Input /></Form.Item>
          <Form.Item name="role" label="Vai trò"><Select options={Object.keys(RP).map((r) => ({ value: r }))} /></Form.Item>
        </Form>
      </Modal>
    </>
  );
}
