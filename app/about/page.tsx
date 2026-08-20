import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import AboutValues from "@/components/AboutValues";
import AboutStats from "@/components/AboutStats";
import AboutGallery from "@/components/AboutGallery";

export const metadata: Metadata = {
  title: "About | EZ Trading LLP",
  description: "EZ Trading LLP is an Almaty-based commodity trading and energy supply company.",
};

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="About EZ Trading"
        title="A trading desk built to make energy sourcing straightforward."
        desc="Based in Almaty, Kazakhstan — facilitating the connection between qualified buyers and suitable suppliers across international energy markets."
        image="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=2400&auto=format&fit=crop"
      />

      <section className="bg-cream py-24 md:py-32">
        <div className="mx-auto max-w-4xl px-6 space-y-6 text-lg leading-relaxed text-mist">
          <p>
            EZ Trading LLP is a commodity trading and energy supply company
            based in Almaty, Kazakhstan. We focus primarily on the sourcing
            and facilitation of petroleum products and other energy
            commodities, connecting qualified buyers with suitable supply
            channels across international markets.
          </p>
          <p>
            Our product portfolio includes refined petroleum products such as
            EN590 diesel, Jet A-1 and gasoline, as well as LNG, LPG, bitumen,
            petroleum coke, sulfur and urea. We work around flexible
            international trading structures, including FOB and CIF
            transactions, with pricing generally linked to market benchmarks
            such as Platts.
          </p>
          <p>
            Our role is essentially to facilitate the commercial connection
            between buyers and suppliers — helping clients identify suitable
            products, volumes, destinations and supply arrangements based on
            their requirements.
          </p>
        </div>
      </section>

      <AboutStats />
      <AboutValues />
      <AboutGallery />

      <section className="bg-forest-deep py-24 md:py-32">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-gold mb-6">Our Mission</p>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl text-cream leading-tight max-w-2xl mx-auto">
            To build lasting commodity relationships and make cross-border
            energy sourcing more efficient and commercially viable.
          </h2>
        </div>
      </section>
    </main>
  );
}
