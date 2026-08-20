import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ProductGrid from "@/components/ProductGrid";

export const metadata: Metadata = {
  title: "Products | EZ Trading LLP",
  description: "Refined petroleum products and energy commodities sourced by EZ Trading LLP.",
};

export default function ProductsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Product Portfolio"
        title="Refined products and energy commodities, sourced to specification."
        desc="From EN590 diesel to LNG, LPG, bitumen, petroleum coke, sulfur and urea — matched to the volumes and destinations you need."
        image="https://images.unsplash.com/photo-1545262810-77515befe149?q=80&w=2400&auto=format&fit=crop"
      />
      <ProductGrid />
    </main>
  );
}
