"use client";

import { HolderOutlined, PlusOutlined, SendOutlined } from "@ant-design/icons";
import { App, Button, DatePicker, Form, Input, Modal, Radio, Select, Table } from "antd";
import { useState } from "react";
import PageHeader from "@/components/cms/page-header";
import StatusTag from "@/components/status-tag";
import { campaigns as seed, groups, notifOrder } from "@/lib/mock";

export default function NotifyPage() {
  const { message } = App.useApp();
  const [rows, setRows] = useState(seed);
  const [order, setOrder] = useState<string[]>([...notifOrder]);
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();
  const when = Form.useWatch("when", form);

  const up = (i: number) => setOrder((o) => { const n = [...o]; [n[i - 1], n[i]] = [n[i], n[i - 1]]; return n; });

  return (
    <>
      <PageHeader
        title="Thông báo"
        sub="Gửi ngay hoặc hẹn giờ (sau thời điểm hiện tại ít nhất 5 phút), theo tất cả hoặc một nhóm KH"
        extra={<Button type="primary" icon={<PlusOutlined />} onClick={() => setOpen(true)}>Tạo thông báo</Button>}
      />
      <section className="card-soft mb-5 p-5">
        <h3 className="mb-3 text-base font-bold">Thứ tự tab thông báo trên app</h3>
        <div className="flex flex-wrap gap-2">
          {order.map((n, i) => (
            <button
              key={n}
              disabled={!i}
              onClick={() => up(i)}
              className="flex items-center gap-2 rounded-full border border-line bg-white py-1.5 pr-4 pl-2 text-sm font-semibold transition enabled:hover:border-brand-400 disabled:cursor-default"
              title={i ? `Đưa ${n} lên trước` : undefined}
            >
              <span className="grid size-6 place-items-center rounded-full bg-brand-gradient text-xs text-white">{i + 1}</span>
              {n}
              {i > 0 && <HolderOutlined className="text-mut" />}
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs text-mut">Bấm vào một tab để đưa lên trước.</p>
      </section>
      <section className="card-soft p-5">
        <Table
          rowKey="code"
          pagination={false}
          scroll={{ x: 760 }}
          dataSource={rows}
          columns={[
            { title: "Mã", dataIndex: "code", render: (v) => <b>{v}</b> },
            { title: "Tên thông báo", dataIndex: "name" },
            { title: "Loại", dataIndex: "type" },
            { title: "Đối tượng", dataIndex: "target" },
            { title: "Thời gian gửi", dataIndex: "t" },
            { title: "Trạng thái", dataIndex: "status", render: (v) => <StatusTag s={v} /> },
          ]}
        />
      </section>

      <Modal
        title="Tạo thông báo"
        open={open}
        width={640}
        onCancel={() => setOpen(false)}
        okText={when === "later" ? "Lên lịch" : "Gửi ngay"}
        okButtonProps={{ icon: <SendOutlined /> }}
        cancelText="Huỷ"
        onOk={() =>
          form.validateFields().then((v) => {
            const now = v.when === "now";
            setRows((r) => [{ code: `TB-${r.length + 1}12`, name: v.title, type: v.type, target: v.target, status: now ? "Đã gửi" : "Đã lên lịch", t: now ? "10:30 02/12/2026" : "08:00 03/12/2026" }, ...r]);
            setOpen(false);
            message.success(now ? "Đã gửi tới app" : "Đã lên lịch");
          })
        }
      >
        <Form
          form={form}
          layout="vertical"
          className="pt-2"
          initialValues={{ type: "Chương trình", target: "Tất cả", when: "now", action: "Mở chương trình", title: "Nhắc hạn chót quét mã 10/01/2027", body: "Còn 39 ngày để quét các cuộn bán trong kỳ Q4." }}
        >
          <div className="grid grid-cols-2 gap-x-4">
            <Form.Item name="type" label="Loại"><Select options={notifOrder.map((t) => ({ value: t }))} /></Form.Item>
            <Form.Item name="target" label="Đối tượng"><Select options={[{ value: "Tất cả" }, ...groups.map((g) => ({ value: g.name }))]} /></Form.Item>
          </div>
          <Form.Item name="title" label="Tiêu đề" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="body" label="Nội dung"><Input.TextArea rows={3} /></Form.Item>
          <div className="grid grid-cols-2 gap-x-4">
            <Form.Item name="when" label="Thời gian gửi">
              <Radio.Group optionType="button" buttonStyle="solid" options={[{ value: "now", label: "Gửi ngay" }, { value: "later", label: "Hẹn giờ" }]} />
            </Form.Item>
            <Form.Item name="action" label="Hành động khi chạm"><Select options={[{ value: "Mở chương trình" }, { value: "Không hành động" }]} /></Form.Item>
          </div>
          {when === "later" && <Form.Item name="at" label="Gửi lúc"><DatePicker showTime className="w-full" format="HH:mm DD/MM/YYYY" /></Form.Item>}
        </Form>
      </Modal>
    </>
  );
}
