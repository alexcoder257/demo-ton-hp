/* Các mảnh UI nhỏ dùng chung cho Web App */
import type { ReactNode } from "react";

export const Box = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`rounded-2xl bg-white p-4 shadow-[var(--shadow-soft)] ${className}`}>{children}</div>
);

export const KV = ({ k, v, vClass = "" }: { k: ReactNode; v: ReactNode; vClass?: string }) => (
  <div className="flex justify-between gap-3 border-b border-dashed border-line py-2 text-[13.5px] last:border-0">
    <span className="text-mut">{k}</span>
    <b className={`text-right font-semibold ${vClass}`}>{v}</b>
  </div>
);

export const SectionHead = ({ title, action }: { title: string; action?: ReactNode }) => (
  <div className="mt-5 mb-2.5 flex items-center justify-between">
    <h4 className="text-[15px] font-bold">{title}</h4>
    {action && <span className="text-[13px] font-semibold text-brand-600">{action}</span>}
  </div>
);

export const PrimaryBtn = ({ children, className = "", ...p }: React.ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button
    {...p}
    className={`bg-brand-gradient w-full rounded-2xl py-3.5 text-[15px] font-bold text-white shadow-[var(--shadow-glow)] transition active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none ${className}`}
  >
    {children}
  </button>
);

export const GhostBtn = ({ children, className = "", ...p }: React.ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button {...p} className={`w-full rounded-2xl bg-slate-100 py-3.5 text-[15px] font-bold text-ink transition active:scale-[.98] ${className}`}>
    {children}
  </button>
);

export const Chip = ({ on, children, ...p }: { on?: boolean } & React.ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button
    {...p}
    className={`shrink-0 rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition ${on ? "bg-brand-gradient text-white shadow-[var(--shadow-glow)]" : "border border-line bg-white text-mut"}`}
  >
    {children}
  </button>
);
