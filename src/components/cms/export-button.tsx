"use client";

import { DownloadOutlined } from "@ant-design/icons";
import { App, Button } from "antd";

export default function ExportButton({ name }: { name: string }) {
  const { message } = App.useApp();
  return (
    <Button icon={<DownloadOutlined />} onClick={() => message.success(`Đã xếp hàng xuất: ${name}`)}>
      Xuất Excel
    </Button>
  );
}
