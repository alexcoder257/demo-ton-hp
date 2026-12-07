import { redirect } from "next/navigation";

/* Trang mặc định là CMS */
export default function Home() {
  redirect("/cms");
}
