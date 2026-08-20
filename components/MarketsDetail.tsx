"use client";

import { motion } from "framer-motion";

const REGIONS = [
  {
    name: "Central Asia",
    desc: "Our home market. Almaty gives us direct reach into regional pipeline and rail infrastructure connecting to wider Eurasian trade routes.",
    products: "Diesel, LPG, Bitumen",
    img: "https://images.unsplash.com/photo-1508444845599-5c89863b1c4a?q=80&w=1600&auto=format&fit=crop",
  },
  {
    name: "Middle East",
    desc: "A core sourcing region for refined products and LPG, with strong FOB loading availability across major Gulf terminals.",
    products: "Jet A-1, Gasoline, LPG",
    img: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1600&auto=format&fit=crop",
  },
  {
    name: "South & Southeast Asia",
    desc: "Fast-growing demand for diesel and LNG as industrial and power generation needs expand across the region.",
    products: "Diesel, LNG, Urea",
    img: "https://images.unsplash.com/photo-1494412651409-8963ce7935a7?q=80&w=1600&auto=format&fit=crop",
  },
  {
    name: "Europe",
    desc: "CIF NWE-benchmarked diesel and refined product supply for buyers requiring delivered-terms arrangements.",
    products: "EN590 Diesel, Gasoline",
    img: "https://images.unsplash.com/photo-1520333789090-1afc82db536a?q=80&w=1600&auto=format&fit=crop",
  },
];

export default function MarketsDetail() {
  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 space-y-20">
        {REGIONS.map((r, i) => (
          <motion.div
            key={r.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className={`grid md:grid-cols-2 gap-10 items-center ${
              i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
            }`}
          >
            <div className="relative h-72 md:h-[420px] overflow-hidden">
              <img src={r.img} alt={r.name} className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/40 to-transparent" />
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-gold-dim mb-4">
                {r.products}
              </p>
              <h3 className="font-display text-3xl text-forest-deep mb-4">{r.name}</h3>
              <p className="text-mist text-lg leading-relaxed">{r.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
