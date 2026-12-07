import Image from "next/image";

/** Ảnh phủ kín khung cha (cha cần `relative` + kích thước). Có lớp nền dự phòng khi ảnh chưa tải. */
export default function Photo({ src, alt = "", sizes = "400px", className = "", priority = false }: { src: string; alt?: string; sizes?: string; className?: string; priority?: boolean }) {
  return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={`bg-slate-200 object-cover ${className}`} />;
}
