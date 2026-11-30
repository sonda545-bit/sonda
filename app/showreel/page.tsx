import type { Metadata } from "next";
import ShowreelPage from "@/components/pages/ShowreelPage";

export const metadata: Metadata = { title: "Showreel" };
export default function Page() {
  return <ShowreelPage />;
}
