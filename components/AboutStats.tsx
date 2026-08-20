"use client";

import { motion } from "framer-motion";

const STATS = [
  { value: "9", label: "Commodity Lines" },
  { value: "4", label: "Regions Served" },
  { value: "2", label: "Trading Structures — FOB & CIF" },
  { value: "1", label: "Desk, End to End" },
];

export default function AboutStats() {
  return (
    <section className="bg-cream-2 py-20">
      <div className="mx-auto max-w-7xl px-6 grid grid-cols-2 lg:grid-cols-4 gap-10">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <p className="font-display font-bold text-4xl sm:text-5xl text-forest-deep">
              {s.value}
            </p>
            <p className="font-mono text-xs uppercase tracking-widest text-mist mt-2">
              {s.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
