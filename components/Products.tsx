"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const PRODUCTS = [
  {
    name: "EN590 Diesel",
    desc: "Ultra-low sulfur automotive gasoil, min. cetane 51.",
    img: "https://images.unsplash.com/photo-1545262810-77515befe149?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Jet A-1",
    desc: "Kerosene-type aviation turbine fuel, freeze point -47°C.",
    img: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Gasoline",
    desc: "Motor spirit across octane grades for regional supply.",
    img: "https://images.unsplash.com/photo-1545262810-77515befe149?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "LNG",
    desc: "Liquefied natural gas for power and industrial supply.",
    img: "https://images.unsplash.com/photo-1567789884554-0b844b597180?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "LPG",
    desc: "Propane and butane for domestic and industrial use.",
    img: "https://images.unsplash.com/photo-1615800098883-6b5f6b6b6b0e?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Bitumen",
    desc: "Penetration-grade bitumen for road construction.",
    img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=1200&auto=format&fit=crop",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
};

export default function Products() {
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
              Product Portfolio
            </p>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl text-cream leading-tight">
              Refined products, sourced to specification.
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-gold border-b border-gold/40 pb-1 hover:text-gold-light whitespace-nowrap"
          >
            Full Portfolio
            <ArrowUpRight size={14} />
          </Link>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {PRODUCTS.map((p) => (
            <motion.div key={p.name} variants={item} className="group relative h-72 overflow-hidden">
              <img
                src={p.img}
                alt={p.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/50 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-display text-xl text-cream mb-1 group-hover:text-gold transition-colors">
                  {p.name}
                </h3>
                <p className="text-xs text-cream/70 leading-relaxed">{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
