"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Scale, LineChart, Globe2 } from "lucide-react";

const POINTS = [
  { icon: Scale, title: "Incoterms-Based Structures", desc: "Transactions structured around FOB and CIF terms familiar to international buyers." },
  { icon: LineChart, title: "Benchmark-Linked Pricing", desc: "Pricing generally tied to recognized market benchmarks such as Platts." },
  { icon: ShieldCheck, title: "Independent Inspection", desc: "Volumes and quality verifiable through independent third-party inspection." },
  { icon: Globe2, title: "Cross-Border Reach", desc: "Supply channels spanning multiple regions to match buyer requirements." },
];

export default function Assurance() {
  return (
    <section className="bg-cream-2 py-24">
      <div className="mx-auto max-w-7xl px-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {POINTS.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <p.icon className="text-gold-dim mb-4" size={24} strokeWidth={1.5} />
            <h3 className="font-display text-base text-forest-deep mb-2">{p.title}</h3>
            <p className="text-sm text-mist leading-relaxed">{p.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
