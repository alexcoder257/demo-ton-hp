import { coilOf, dealer, excluded, kgProg, ME, myAcc, points, prog, tierOf, type Coil } from "@/lib/mock";

export type ScanResult =
  | { k: "notfound"; code: string }
  | { k: "used"; c: Coil }
  | { k: "missing"; c: Coil }
  | { k: "far"; c: Coil; dist: number }
  | { k: "ok"; c: Coil; far?: boolean; transfer?: boolean; acc?: { kg: number; money: number } }
  | { k: "inner"; c: Coil; pts: number };

/** Mô phỏng kết quả quét — chỉ đọc dữ liệu mẫu, không ghi. */
export function simulateScan(kind: "outer" | "inner", raw: string, far = false, force = false): ScanResult {
  const c = coilOf(raw);
  if (!c) return { k: "notfound", code: raw.toUpperCase() };

  if (kind === "inner") {
    if (c.inner) return { k: "used", c };
    return { k: "inner", c, pts: Math.round((prog("TD-QRT")?.pts ?? 10) * tierOf(points.rank).rate) };
  }

  const fromC1 = !!c.outer && c.outer.by !== ME && dealer(c.outer.by).type === "C1";
  if (c.outer && !fromC1) return { k: "used", c };
  if (!c.sold || !c.kg) return { k: "missing", c };
  if (far && !force) return { k: "far", c, dist: 1350 };
  if (far) return { k: "ok", c, far: true };

  const p = kgProg();
  const okType = (p.attrs?.["Loại sản phẩm"] ?? []).includes(c.type) && (p.attrs?.["Màu sắc"] ?? []).includes(c.color);
  const inPeriod = c.sold >= p.from && c.sold <= p.to;
  const isExcluded = excluded.some((e) => e.code === c.code);
  if (!okType || !inPeriod || isExcluded) return { k: "ok", c };

  const cur = myAcc(ME);
  const kg = cur.kg + c.kg;
  return { k: "ok", c, transfer: fromC1, acc: { kg, money: kg * (p.price ?? 0) } };
}
