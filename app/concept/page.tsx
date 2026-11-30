import type { Metadata } from "next";
import ConceptPage from "@/components/pages/ConceptPage";

export const metadata: Metadata = { title: "Concept", description: "Concept Art & Visual Development" };
export default function Page() {
  return <ConceptPage />;
}
