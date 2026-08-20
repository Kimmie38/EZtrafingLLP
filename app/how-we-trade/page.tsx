import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ProcessDetail from "@/components/ProcessDetail";
import IncotermsSplit from "@/components/IncotermsSplit";

export const metadata: Metadata = {
  title: "How We Trade | EZ Trading LLP",
  description: "How EZ Trading LLP structures international petroleum and energy commodity transactions.",
};

export default function HowWeTradePage() {
  return (
    <main>
      <PageHero
        eyebrow="How We Trade"
        title="Flexible international structures, from inquiry to delivery."
        desc="Transactions built around FOB and CIF terms, priced against recognized market benchmarks such as Platts."
        image="https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=2400&auto=format&fit=crop"
      />
      <ProcessDetail />
      <IncotermsSplit />
    </main>
  );
}
