"use client";

import { PlusOutlined } from "@ant-design/icons";
import { App, Button, Collapse } from "antd";
import PageHeader from "@/components/cms/page-header";
import { faq } from "@/lib/mock";

export default function FaqPage() {
  const { message } = App.useApp();
  return (
    <>
      <PageHeader title="Trung tâm hỗ trợ" sub='Nội dung nhiều cấp, luôn có nhóm "Câu hỏi khác"' extra={<Button type="primary" icon={<PlusOutlined />} onClick={() => message.info("Đã mở form tạo nội dung hỗ trợ")}>Tạo nội dung</Button>} />
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        {faq.map((g) => (
          <section key={g.g} className="card-soft p-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-base font-bold">{g.g}</h3>
              <span className="rounded-full bg-brand-50 px-2.5 text-xs font-semibold text-brand-600">{g.items.length} câu</span>
            </div>
            <Collapse ghost items={g.items.map(([q, a], i) => ({ key: i, label: <b>{q}</b>, children: <p className="text-mut">{a}</p> }))} />
          </section>
        ))}
      </div>
    </>
  );
}
