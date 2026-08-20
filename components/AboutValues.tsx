"use client";

import { motion } from "framer-motion";
import { Handshake, Compass, Scale3d, Timer } from "lucide-react";

const VALUES = [
  { icon: Handshake, title: "Reliability", desc: "Consistent, dependable arrangements clients can plan around." },
  { icon: Compass, title: "Clarity", desc: "Straightforward terms — no unnecessary layers between buyer and supply." },
  { icon: Scale3d, title: "Fair Structuring", desc: "Benchmark-linked pricing that reflects real market conditions." },
  { icon: Timer, title: "Responsiveness", desc: "A desk that moves at the pace international trade requires." },
];

export default function AboutValues() {
  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5 }}
          className="font-mono text-xs uppercase tracking-[0.25em] text-gold-dim mb-5"
        >
          What Guides Us
        </motion.p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {VALUES.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <v.icon className="text-gold-dim mb-4" size={26} strokeWidth={1.5} />
              <h3 className="font-display text-lg text-forest-deep mb-2">{v.title}</h3>
              <p className="text-sm text-mist leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
