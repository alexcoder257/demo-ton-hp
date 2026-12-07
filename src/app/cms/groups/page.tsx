"use client";

import { PlusOutlined } from "@ant-design/icons";
import { App, Button, Checkbox, Form, Input, Modal, Select, Table } from "antd";
import { useState } from "react";
import PageHeader from "@/components/cms/page-header";
import StatusTag from "@/components/status-tag";
import { groups as seed } from "@/lib/mock";

export default function GroupsPage() {
  const { message } = App.useApp();
  const [rows, setRows] = useState(seed);
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();

  return (
    <>
      <PageHeader
        title="Nhóm khách hàng"
        sub="Dùng để gắn vào chương trình, thông báo và tin tức"
        extra={<Button type="primary" icon={<PlusOutlined />} onClick={() => setOpen(true)}>Tạo nhóm</Button>}
      />
      <section className="card-soft p-5">
        <Table
          rowKey="code"
          dataSource={rows}
          pagination={false}
          scroll={{ x: 720 }}
          columns={[
            { title: "Mã nhóm", dataIndex: "code", render: (v) => <b>{v}</b> },
            { title: "Tên nhóm", dataIndex: "name" },
            { title: "Cách tạo", dataIndex: "kind" },
            { title: "Số KH", dataIndex: "n", align: "right" },
            { title: "Trạng thái", dataIndex: "active", render: (v) => <StatusTag s={v ? "Hoạt động" : "Ngưng"} /> },
            { title: "Cập nhật", dataIndex: "upd" },
          ]}
        />
        <p className="mt-4 rounded-xl bg-brand-50 px-4 py-3 text-sm text-brand-800">
          Import Excel 3 sheet: <b>CUSTOMERGROUP</b> (bắt buộc), <b>GROUPATTRIBUTE</b> (khi tạo theo thuộc tính), <b>CUSTOMERLIST</b> (khi tạo theo danh sách).
        </p>
      </section>

      <Modal
        title="Tạo nhóm khách hàng"
        open={open}
        onCancel={() => setOpen(false)}
        okText="Lưu"
        cancelText="Huỷ"
        onOk={() =>
          form.validateFields().then((v) => {
            setRows((r) => [{ code: v.code, name: v.name, kind: v.kind, n: 0, active: true, upd: "02/12/2026" }, ...r]);
            setOpen(false);
            form.resetFields();
            message.success("Đã tạo nhóm");
          })
        }
      >
        <Form form={form} layout="vertical" initialValues={{ kind: "Khu vực địa lý", provinces: ["Hà Nội", "Hải Phòng"] }} className="pt-2">
          <div className="grid grid-cols-2 gap-x-4">
            <Form.Item name="code" label="Mã nhóm" rules={[{ required: true, message: "Nhập mã nhóm" }]}>
              <Input placeholder="VD: HP-C2" />
            </Form.Item>
            <Form.Item name="name" label="Tên nhóm" rules={[{ required: true, message: "Nhập tên nhóm" }]}>
              <Input placeholder="VD: Đại lý Hải Phòng" />
            </Form.Item>
          </div>
          <Form.Item name="kind" label="Cách xác định cửa hàng">
            <Select options={["Khu vực địa lý", "Thuộc tính KH", "Danh sách cụ thể"].map((x) => ({ value: x }))} />
          </Form.Item>
          <Form.Item name="provinces" label="Tỉnh/thành áp dụng">
            <Checkbox.Group options={["Hà Nội", "Hải Phòng", "Hưng Yên", "Bắc Ninh", "Quảng Ninh", "Nam Định"]} />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}
