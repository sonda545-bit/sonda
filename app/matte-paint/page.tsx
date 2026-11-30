import type { Metadata } from "next";
import MattePaintPage from "@/components/pages/MattePaintPage";

export const metadata: Metadata = { title: "Matte Paint", description: "Selected Film & Television Projects" };
export default function Page() {
  return <MattePaintPage />;
}
