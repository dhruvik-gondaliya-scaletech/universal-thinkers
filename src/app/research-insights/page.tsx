import type { Metadata } from "next";
import { PageBanner } from "@/features/site/PageBanner";
import { PageShell } from "@/features/site/PageShell";
import { ResearchInsightsTable } from "@/features/site/ResearchInsightsTable";

export const metadata: Metadata = { title: "Research Insights — Universal Thinkers" };

export default function ResearchInsightsPage() {
  return (
    <PageShell>
      <PageBanner eyebrow="Saved for later" title="Research Insights">
        <p>Your saved investigations, kept on this device. Print the list or remove items as you go.</p>
      </PageBanner>
      <section className="mx-auto max-w-[1200px] px-5 md:px-8 pt-12">
        <ResearchInsightsTable />
      </section>
    </PageShell>
  );
}
