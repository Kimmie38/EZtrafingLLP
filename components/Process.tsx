"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Search, Link2, FileSignature, Ship, ArrowUpRight } from "lucide-react";

const STEPS = [
  { icon: Search, title: "Inquiry", desc: "You share the product, volume, destination and timing you need." },
  { icon: Link2, title: "Sourcing", desc: "We identify suitable supply channels and match them to your requirement." },
  { icon: FileSignature, title: "Contract", desc: "Terms are agreed on FOB or CIF structures, priced against benchmarks." },
  { icon: Ship, title: "Delivery", desc: "The arrangement is executed and coordinated through to destination." },
];

export default function Process() {
  return (
    <section className="bg-cream py-28 md:py-36 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-20 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-gold-dim mb-5">
              How We Trade
            </p>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl text-forest-deep leading-tight">
              From first inquiry to delivery.
            </h2>
          </div>
          <Link
            href="/how-we-trade"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-forest-deep border-b border-forest-deep/30 pb-1 hover:text-gold-dim whitespace-nowrap"
          >
            Full Process
            <ArrowUpRight size={14} />
          </Link>
        </motion.div>

        <div className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ originX: 0 }}
            className="hidden lg:block absolute top-6 left-0 right-0 h-px bg-gradient-to-r from-gold-dim/60 via-gold-dim/30 to-transparent"
          />

          {STEPS.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="w-12 h-12 rounded-full border border-forest/30 bg-cream flex items-center justify-center">
                  <s.icon className="text-forest" size={18} strokeWidth={1.5} />
                </span>
                <span className="font-mono text-xs text-mist">0{i + 1}</span>
              </div>
              <h3 className="font-display text-xl text-forest-deep mb-2">{s.title}</h3>
              <p className="text-sm text-mist leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20 flex flex-wrap gap-4"
        >
          {["FOB", "CIF", "Platts-Linked Pricing", "Negotiable Volumes"].map((tag) => (
            <span
              key={tag}
              className="font-mono text-xs uppercase tracking-widest border border-forest/20 text-forest-deep px-4 py-2"
            >
              {tag}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
