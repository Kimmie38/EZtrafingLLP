"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDownRight } from "lucide-react";

const TAGLINES = [
  "Where Energy Finds Its Route",
  "Connecting Buyers to the Right Supply, Anywhere",
  "Petroleum, LNG & LPG — Sourced with Precision",
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % TAGLINES.length);
    }, 3800);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-end overflow-hidden bg-forest-deep grain-overlay">
      <motion.div
        initial={{ scale: 1.12, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0"
      >
        <img
          src="https://images.unsplash.com/photo-1518709268805-4e9042af2176?q=80&w=2400&auto=format&fit=crop"
          alt="Petroleum storage terminal at dusk"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/75 to-forest-deep/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-deep/80 via-transparent to-forest-deep/50" />
        <div className="absolute inset-0 bg-forest/20 mix-blend-multiply" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-7xl w-full px-6 pb-28 pt-40">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="font-mono text-xs uppercase tracking-[0.25em] text-gold mb-6"
        >
          EZ Trading LLP — Almaty, Kazakhstan
        </motion.p>

        <div className="h-[160px] sm:h-[200px] md:h-[220px]">
          <AnimatePresence mode="wait">
            <motion.h1
              key={index}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-semibold text-4xl sm:text-6xl md:text-7xl leading-[1.05] tracking-tight text-cream max-w-4xl"
            >
              {TAGLINES[index]}
            </motion.h1>
          </AnimatePresence>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-6 max-w-xl text-cream/75 text-base sm:text-lg leading-relaxed"
        >
          We facilitate the commercial connection between qualified buyers and
          suitable suppliers of refined petroleum products and energy
          commodities — structured around FOB and CIF terms, priced against
          international benchmarks.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-10 flex items-center gap-6"
        >
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-gold text-forest-deep font-mono text-xs font-semibold uppercase tracking-widest px-6 py-4 hover:bg-gold-light transition-colors"
          >
            View Our Portfolio
            <ArrowDownRight size={16} />
          </Link>
          <Link
            href="/contact"
            className="font-mono text-xs uppercase tracking-widest text-cream/70 hover:text-gold transition-colors border-b border-cream/30 pb-1"
          >
            Talk to Our Desk
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
