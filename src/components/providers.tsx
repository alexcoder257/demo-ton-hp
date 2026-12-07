"use client";

import { App as AntApp, ConfigProvider } from "antd";
import viVN from "antd/locale/vi_VN";
import dayjs from "dayjs";
import "dayjs/locale/vi";
import { antdTheme } from "@/lib/theme";

dayjs.locale("vi");

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ConfigProvider theme={antdTheme} locale={viVN}>
      <AntApp>{children}</AntApp>
    </ConfigProvider>
  );
}
