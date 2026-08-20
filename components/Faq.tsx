"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const FAQS = [
  { q: "What products does EZ Trading facilitate?", a: "Refined petroleum products including EN590 diesel, Jet A-1 and gasoline, as well as LNG, LPG, bitumen, petroleum coke, sulfur and urea." },
  { q: "What trading structures do you use?", a: "We work with flexible international structures, primarily FOB and CIF, with pricing generally linked to market benchmarks such as Platts." },
  { q: "How does EZ Trading fit into a transaction?", a: "We facilitate the commercial connection between qualified buyers and suitable suppliers — helping identify products, volumes, destinations and supply arrangements that fit your requirements." },
  { q: "Where is EZ Trading based?", a: "EZ Trading LLP is based in Almaty, Kazakhstan, and works across international markets." },
  { q: "How do I start an inquiry?", a: "Reach out through our contact desk with your product, volume, destination and timing — our team will respond with suitable options." },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-cream py-28 md:py-36">
      <div className="mx-auto max-w-4xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-gold-dim mb-5">FAQ</p>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl text-forest-deep leading-tight">
            Common questions from buyers.
          </h2>
        </motion.div>

        <div className="divide-y divide-forest/10 border-t border-b border-forest/10">
          {FAQS.map((f, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={f.q}>
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between py-6 text-left group"
                >
                  <span className="font-display text-lg text-forest-deep group-hover:text-gold-dim transition-colors pr-6">
                    {f.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-gold-dim shrink-0"
                  >
                    <Plus size={20} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="text-mist text-sm leading-relaxed pb-6 pr-10">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
