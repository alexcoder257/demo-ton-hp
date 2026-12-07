import type { Metadata } from "next";
import MobileShell from "@/components/mobile/mobile-shell";

export const metadata: Metadata = { title: "Web App đại lý · TônLink" };

export default function AppLayout({ children }: LayoutProps<"/app">) {
  return <MobileShell>{children}</MobileShell>;
}
