"use client";

import { PlusOutlined } from "@ant-design/icons";
import { App, Button, Segmented } from "antd";
import { useState } from "react";
import PageHeader from "@/components/cms/page-header";
import Photo from "@/components/photo";
import StatusTag from "@/components/status-tag";
import { news } from "@/lib/mock";

export default function NewsPage() {
  const { message } = App.useApp();
  const [cat, setCat] = useState("Tất cả");
  return (
    <>
      <PageHeader title="Tin tức" sub="Trang chủ app hiện tối đa 6 tin mới nhất còn hiệu lực" extra={<Button type="primary" icon={<PlusOutlined />} onClick={() => message.info("Đã mở form tạo tin tức")}>Tạo tin tức</Button>} />
      <Segmented className="mb-5" value={cat} onChange={(v) => setCat(v as string)} options={["Tất cả", "Sản phẩm", "Khuyến mãi", "Sự kiện"]} />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {news.filter((n) => cat === "Tất cả" || n.cat === cat).map((n) => (
          <article key={n.id} className="card-soft group overflow-hidden transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-glow)]">
            <div className="relative h-40 overflow-hidden">
              <Photo src={n.img} alt={n.title} sizes="(min-width: 1280px) 25vw, 50vw" className="transition duration-300 group-hover:scale-105" />
              <span className="absolute top-3 left-3 rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-ink">{n.cat}</span>
            </div>
            <div className="p-4">
              <h3 className="line-clamp-2 font-bold">{n.title}</h3>
              <p className="mt-1 line-clamp-2 text-sm text-mut">{n.body}</p>
              <div className="mt-3 flex items-center justify-between text-xs text-mut">
                <span>{n.t} · Tất cả</span>
                <StatusTag s="Hoạt động" />
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
