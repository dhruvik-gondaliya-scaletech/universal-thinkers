import type { Metadata } from "next";
import { correctionsPage } from "@/content/legal";
import { LegalPage } from "@/features/site/LegalPage";

export const metadata: Metadata = { title: "Corrections & Right of Reply — Universal Thinkers" };

export default function Page() {
  return <LegalPage eyebrow="Legal" {...correctionsPage} />;
}
