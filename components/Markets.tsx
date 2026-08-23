"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const REGIONS = [
  { name: "Central Asia", desc: "Home base — Almaty, Kazakhstan.", img: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1400&auto=format&fit=crop" },
  { name: "Middle East", desc: "Refined product and LPG sourcing.", img: "https://images.unsplash.com/photo-1494412651409-8963ce7935a7?q=80&w=1400&auto=format&fit=crop" },
  { name: "South & SE Asia", desc: "Growing demand for diesel and LNG.", img: "https://images.unsplash.com/photo-1520333789090-1afc82db536a?q=80&w=1400&auto=format&fit=crop" },
  { name: "Europe", desc: "CIF NWE benchmark-linked supply.", img: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1400&auto=format&fit=crop" },
];

export default function Markets() {
  return (
    <section className="bg-forest-deep py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-16 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-gold mb-5">
              Markets We Serve
            </p>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl text-cream leading-tight">
              Energy relationships across international markets.
            </h2>
          </div>
          <Link
            href="/markets"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-gold border-b border-gold/40 pb-1 hover:text-gold-light whitespace-nowrap"
          >
            All Markets
            <ArrowUpRight size={14} />
          </Link>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {REGIONS.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative h-80 overflow-hidden"
            >
              <img
                src={r.img}
                alt={r.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-display text-lg text-cream mb-1">{r.name}</h3>
                <p className="text-xs text-cream/70">{r.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
