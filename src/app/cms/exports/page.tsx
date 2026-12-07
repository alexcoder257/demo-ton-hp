"use client";

import { DownloadOutlined } from "@ant-design/icons";
import { App, Button, Table } from "antd";
import PageHeader from "@/components/cms/page-header";
import StatusTag from "@/components/status-tag";
import { exportsLog } from "@/lib/mock";

export default function ExportsPage() {
  const { message } = App.useApp();
  return (
    <>
      <PageHeader title="Lịch sử xuất dữ liệu" sub="Yêu cầu xuất xếp hàng chờ, có số chứng từ theo ngày, tải lại không giới hạn" />
      <section className="card-soft p-5">
        <Table
          rowKey="no"
          pagination={false}
          scroll={{ x: 700 }}
          dataSource={exportsLog}
          columns={[
            { title: "Số chứng từ", dataIndex: "no", render: (v) => <b>{v}</b> },
            { title: "Báo cáo", dataIndex: "name" },
            { title: "Thời gian", dataIndex: "t" },
            { title: "Trạng thái", dataIndex: "status", render: (v) => <StatusTag s={v} /> },
            { title: "", render: (_, e) => (e.status === "Đã xử lý" ? <Button size="small" icon={<DownloadOutlined />} onClick={() => message.info("Bản demo không tải file thật")}>Tải file</Button> : null) },
          ]}
        />
      </section>
    </>
  );
}
