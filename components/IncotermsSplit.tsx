"use client";

import { motion } from "framer-motion";

export default function IncotermsSplit() {
  return (
    <section className="bg-forest-deep py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5 }}
          className="font-mono text-xs uppercase tracking-[0.25em] text-gold mb-12 text-center"
        >
          Trading Structures
        </motion.p>

        <div className="grid md:grid-cols-2 gap-px bg-cream/10">
          {[
            {
              term: "FOB",
              full: "Free On Board",
              desc: "Risk and cost transfer to the buyer once product is loaded onto the vessel at the origin port. Buyer typically arranges freight and insurance from that point.",
            },
            {
              term: "CIF",
              full: "Cost, Insurance & Freight",
              desc: "Seller arranges and covers freight and insurance to the named destination port, simplifying logistics for the buyer at the receiving end.",
            },
          ].map((t) => (
            <div key={t.term} className="bg-forest-deep p-10 md:p-14">
              <p className="font-display font-bold text-5xl text-gold mb-3">{t.term}</p>
              <p className="font-mono text-xs uppercase tracking-widest text-cream/60 mb-6">{t.full}</p>
              <p className="text-cream/75 leading-relaxed">{t.desc}</p>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-cream/50 font-mono max-w-2xl mx-auto">
          Pricing on both structures is generally linked to a recognized market benchmark such as Platts.
        </p>
      </div>
    </section>
  );
}
