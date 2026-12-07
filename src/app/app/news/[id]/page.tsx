"use client";

import { useParams } from "next/navigation";
import AppHeader from "@/components/mobile/app-header";
import Photo from "@/components/photo";
import { news } from "@/lib/mock";

export default function NewsDetail() {
  const { id } = useParams<{ id: string }>();
  const n = news[Number(id)] ?? news[0];
  return (
    <>
      <AppHeader title="Tin tức" />
      <div className="relative h-52"><Photo src={n.img} alt={n.title} sizes="420px" priority /></div>
      <article className="-mt-6 rounded-t-[28px] bg-[#f4f7fd] p-5">
        <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">{n.cat}</span>
        <h1 className="mt-3 text-xl leading-snug font-extrabold">{n.title}</h1>
        <p className="mt-1 text-xs text-mut">Cập nhật {n.t}</p>
        <p className="mt-4 text-[15px] leading-relaxed">{n.body}</p>
      </article>
    </>
  );
}
