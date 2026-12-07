import type { Metadata } from "next";
import CmsShell from "@/components/cms/cms-shell";

export const metadata: Metadata = { title: "CMS quản trị · TônLink" };

export default function CmsLayout({ children }: LayoutProps<"/cms">) {
  return <CmsShell>{children}</CmsShell>;
}
