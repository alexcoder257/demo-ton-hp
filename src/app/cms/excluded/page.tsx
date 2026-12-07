"use client";

import { InboxOutlined, PlusOutlined } from "@ant-design/icons";
import { Alert, App, Button, Input, Modal, Table } from "antd";
import { useState } from "react";
import ExportButton from "@/components/cms/export-button";
import PageHeader from "@/components/cms/page-header";
import StatusTag from "@/components/status-tag";
import { acc, coilOf, dealer, excluded as seed } from "@/lib/mock";
import { fmt } from "@/lib/format";

export default function ExcludedPage() {
  const { message } = App.useApp();
  const [rows, setRows] = useState(seed);
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("12HKJ181");
  const [errs, setErrs] = useState<string[]>([]);

  const submit = () => {
    const codes = text.split(/[\s,;]+/).map((x) => x.trim().toUpperCase()).filter(Boolean);
    const e = codes
      .map((x, i) => (!coilOf(x) ? `Dòng ${i + 2}: mã ${x} không có trên hệ thống` : rows.some((r) => r.code === x) ? `Dòng ${i + 2}: mã ${x} đã có trong danh sách` : null))
      .filter(Boolean) as string[];
    if (!codes.length) return setErrs(["File chưa có dòng dữ liệu nào"]);
    if (e.length) return setErrs(e);
    setRows((r) => [...codes.map((code) => ({ code, t: "10:30 02/12/2026", by: "admin.thp" })), ...r]);
    setOpen(false);
    setErrs([]);
    message.success("Đã nhập. Đại lý bị ảnh hưởng đã nhận thông báo trừ.");
  };

  return (
    <>
      <PageHeader
        title="Cuộn không ghi nhận tích lũy"
        sub="Cuộn bán cho công trình. Tải lên sau khi đã ghi nhận thì hệ thống trừ lại và báo cho đại lý."
        extra={
          <>
            <Button type="primary" icon={<PlusOutlined />} onClick={() => setOpen(true)}>Thêm từ Excel</Button>
            <ExportButton name="Cuộn không ghi nhận" />
          </>
        }
      />
      <section className="card-soft p-5">
        <Table
          rowKey="code"
          dataSource={rows}
          pagination={false}
          scroll={{ x: 860 }}
          columns={[
            { title: "Thời gian nhận", dataIndex: "t" },
            { title: "Mã cuộn", dataIndex: "code", render: (v) => <b>{v}</b> },
            { title: "Sản phẩm", dataIndex: "code", key: "p", render: (v) => { const c = coilOf(v); return c ? `${c.name} · ${c.color}` : "—"; } },
            { title: "Mét", dataIndex: "code", key: "m", align: "right", render: (v) => fmt(coilOf(v)?.m) },
            {
              title: "Ảnh hưởng",
              dataIndex: "code",
              key: "a",
              render: (v) => {
                const a = acc.find((x) => x.code === v && x.status !== "Đã chuyển");
                return a ? <StatusTag s="Đã hủy" label={`Đã trừ ${fmt(a.kg)} kg · ${dealer(a.dealer).store}`} /> : <StatusTag s="Mới" label="Chặn trước khi quét" />;
              },
            },
            { title: "Người tải", dataIndex: "by" },
          ]}
        />
      </section>

      <Modal title="Thêm mã cuộn không ghi nhận" open={open} onCancel={() => setOpen(false)} onOk={submit} okText="Kiểm tra & nhập" cancelText="Huỷ">
        <div className="space-y-3 pt-2">
          <div className="grid place-items-center rounded-2xl border-2 border-dashed border-brand-200 bg-brand-50/60 py-6 text-center text-sm text-mut">
            <InboxOutlined className="text-3xl text-brand-500" />
            <div className="mt-2">Kéo file Excel vào đây · chỉ cần cột <b>Mã cuộn tôn</b></div>
          </div>
          <p className="text-sm text-mut">Demo: dán mã, mỗi dòng một mã. Có dòng lỗi thì cả file không được nhập.</p>
          <Input.TextArea rows={4} value={text} onChange={(e) => setText(e.target.value)} />
          <p className="text-xs text-mut">Thử: <b>12HKJ181</b> (đã ghi nhận, sẽ bị trừ), <b>12HKJ201</b> (chưa quét, chặn trước), <b>ABC123</b> (lỗi).</p>
          {errs.length > 0 && <Alert type="error" showIcon title={errs.map((e) => <div key={e}>{e}</div>)} />}
        </div>
      </Modal>
    </>
  );
}
