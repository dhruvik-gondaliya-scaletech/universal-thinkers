import type { Metadata } from "next";
import { disclaimerPage } from "@/content/legal";
import { LegalPage } from "@/features/site/LegalPage";

export const metadata: Metadata = { title: "Disclaimer & Terms of Use — Universal Thinkers" };

export default function Page() {
  return <LegalPage eyebrow="Legal" {...disclaimerPage} />;
}
