"use client";

import { UploadOutlined } from "@ant-design/icons";
import { App, Button, Form, Input, Upload } from "antd";
import { LogoMark } from "@/components/logo";
import PageHeader from "@/components/cms/page-header";
import { brand } from "@/lib/mock";

export default function BrandPage() {
  const { message } = App.useApp();
  const [form] = Form.useForm();
  const v = Form.useWatch([], form) ?? brand;
  return (
    <>
      <PageHeader title="Thông tin thương hiệu" sub="Hiển thị ở màn hình chọn nhà cung cấp và trang chủ app" />
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.4fr_1fr]">
        <section className="card-soft p-6">
          <Form form={form} layout="vertical" initialValues={brand} onFinish={() => message.success("Đã lưu thông tin thương hiệu")}>
            <div className="grid grid-cols-1 gap-x-4 md:grid-cols-2">
              <Form.Item name="name" label="Tên thương hiệu"><Input /></Form.Item>
              <Form.Item name="display" label="Tên hiển thị"><Input /></Form.Item>
              <Form.Item name="hotline" label="Hotline"><Input /></Form.Item>
              <Form.Item label="Logo / hình nền">
                <Upload beforeUpload={() => false} maxCount={1}><Button icon={<UploadOutlined />}>Chọn ảnh</Button></Upload>
              </Form.Item>
            </div>
            <Form.Item name="desc" label="Mô tả thương hiệu"><Input.TextArea rows={3} /></Form.Item>
            <Button type="primary" htmlType="submit">Lưu thay đổi</Button>
          </Form>
        </section>
        <section className="card-soft p-6">
          <h3 className="mb-4 text-base font-bold">Xem trước trên app</h3>
          <div className="mx-auto max-w-xs rounded-3xl bg-slate-50 p-4">
            <div className="rounded-2xl border-2 border-brand-500 bg-white p-5 text-center shadow-[var(--shadow-glow)]">
              <div className="mx-auto mb-3 w-fit"><LogoMark size={48} /></div>
              <b className="block text-lg text-brand-600">{v.display}</b>
              <p className="mt-1 text-sm text-mut">{v.desc}</p>
              <div className="mt-3 text-xs font-semibold text-mut">Hotline {v.hotline}</div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
