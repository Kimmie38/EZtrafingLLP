"use client";

import { motion } from "framer-motion";
import { Search, Link2, FileSignature, Ship } from "lucide-react";

const STEPS = [
  {
    icon: Search,
    title: "01 — Inquiry",
    desc: "You share what you need: product, volume, destination port and target timing. There's no minimum complexity — a clear inquiry is enough to start.",
    img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200&auto=format&fit=crop",
  },
  {
    icon: Link2,
    title: "02 — Sourcing",
    desc: "We work our supply channels to identify suppliers who can actually meet your volume, spec and destination — not just the closest match on paper.",
    img: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1200&auto=format&fit=crop",
  },
  {
    icon: FileSignature,
    title: "03 — Contract",
    desc: "Terms are agreed on FOB or CIF structures. Pricing is generally linked to a market benchmark such as Platts, so both sides work from the same reference.",
    img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1200&auto=format&fit=crop",
  },
  {
    icon: Ship,
    title: "04 — Delivery",
    desc: "The arrangement is executed and coordinated through to destination, with independent inspection available to verify volume and quality.",
    img: "https://images.unsplash.com/photo-1494412651409-8963ce7935a7?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function ProcessDetail() {
  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 space-y-24">
        {STEPS.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className={`grid md:grid-cols-2 gap-10 items-center ${
              i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
            }`}
          >
            <div className="relative h-72 md:h-96 overflow-hidden">
              <img src={s.img} alt={s.title} className="absolute inset-0 w-full h-full object-cover" />
            </div>
            <div>
              <s.icon className="text-gold-dim mb-6" size={32} strokeWidth={1.5} />
              <h3 className="font-display text-2xl sm:text-3xl text-forest-deep mb-4">{s.title}</h3>
              <p className="text-mist text-base sm:text-lg leading-relaxed">{s.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
