import type { Metadata } from "next";
import EtcPage from "@/components/pages/EtcPage";

export const metadata: Metadata = { title: "Etc", description: "Commercials, Music Videos & Other Works" };
export default function Page() {
  return <EtcPage />;
}
