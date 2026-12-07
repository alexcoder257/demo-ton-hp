export const fmt = (n: number | undefined | null) => Number(n || 0).toLocaleString("vi-VN");
export const vnd = (n: number | undefined | null) => `${fmt(n)} đ`;
/** "2026-11-08" -> "08/11/2026" */
export const dvn = (s?: string | null) => (s ? s.split("-").reverse().join("/") : "—");
