import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import MarketsDetail from "@/components/MarketsDetail";

export const metadata: Metadata = {
  title: "Markets | EZ Trading LLP",
  description: "Regions and markets served by EZ Trading LLP's international energy supply network.",
};

export default function MarketsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Markets We Serve"
        title="Building energy relationships across international markets."
        desc="From our base in Almaty, we connect buyers and suppliers across Central Asia, the Middle East, South & Southeast Asia and Europe."
        image="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2400&auto=format&fit=crop"
      />
      <MarketsDetail />
    </main>
  );
}
