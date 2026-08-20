"use client";

import { motion } from "framer-motion";

const PRODUCTS = [
  {
    name: "EN590 Diesel",
    desc: "Ultra-low sulfur automotive gasoil (ULSD), the standard road diesel grade referenced across European and adjacent markets.",
    specs: ["Cetane ≥ 51", "Sulfur ≤ 10 ppm", "Density 820–845 kg/m³"],
    basis: "Platts CIF NWE",
    img: "https://images.unsplash.com/photo-1545262810-77515befe149?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Jet A-1",
    desc: "Kerosene-type aviation turbine fuel used across most civil and military turbine aircraft outside North America.",
    specs: ["Flash point ≥ 38°C", "Freeze point ≤ -47°C", "DEF STAN 91-91 / ASTM D1655"],
    basis: "Platts FOB",
    img: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Gasoline",
    desc: "Motor spirit supplied across regional octane grades for retail and bulk distribution.",
    specs: ["RON grades on request", "Regional spec compliance"],
    basis: "Platts MOPS",
    img: "https://images.unsplash.com/photo-1545262810-77515befe149?q=80&w=1201&auto=format&fit=crop",
  },
  {
    name: "LNG",
    desc: "Liquefied natural gas for power generation, industrial process heat and city-gate supply.",
    specs: ["Cryogenic transport", "Volumes negotiable"],
    basis: "JKM-linked",
    img: "https://images.unsplash.com/photo-1567789884554-0b844b597180?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "LPG",
    desc: "Propane and butane for domestic cylinder markets, autogas and industrial applications.",
    specs: ["Propane / Butane / Mix", "Bulk & packaged"],
    basis: "Platts CP",
    img: "https://images.unsplash.com/photo-1615800098883-6b5f6b6b6b0e?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Bitumen",
    desc: "Penetration-grade bitumen for road construction, paving contractors and asphalt plants.",
    specs: ["Pen Grade 60/70, 80/100", "Drums or bulk"],
    basis: "FOB / CIF",
    img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Petroleum Coke",
    desc: "Fuel and calcined grade petcoke for cement kilns, power plants and industrial furnaces.",
    specs: ["Fuel & calcined grades", "Bulk vessel loading"],
    basis: "FOB",
    img: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Sulfur",
    desc: "Granular and lump sulfur for fertilizer production and industrial chemical processes.",
    specs: ["Granular / Lump", "Bulk vessel loading"],
    basis: "FOB",
    img: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Urea",
    desc: "Prilled 46% nitrogen urea for agricultural fertilizer blenders and industrial buyers.",
    specs: ["Prilled 46% N", "Bagged or bulk"],
    basis: "FOB",
    img: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?q=80&w=1200&auto=format&fit=crop",
  },
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
};

export default function ProductGrid() {
  return (
    <section className="bg-cream py-24 md:py-32">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="mx-auto max-w-7xl px-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {PRODUCTS.map((p) => (
          <motion.div key={p.name} variants={item} className="group bg-white border border-forest/10 overflow-hidden">
            <div className="relative h-48 overflow-hidden">
              <img
                src={p.img}
                alt={p.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <span className="absolute top-3 right-3 bg-forest-deep/80 text-gold font-mono text-[10px] uppercase tracking-widest px-2 py-1">
                {p.basis}
              </span>
            </div>
            <div className="p-6">
              <h3 className="font-display text-xl text-forest-deep mb-2">{p.name}</h3>
              <p className="text-sm text-mist leading-relaxed mb-4">{p.desc}</p>
              <div className="flex flex-wrap gap-2">
                {p.specs.map((s) => (
                  <span
                    key={s}
                    className="font-mono text-[10px] uppercase tracking-wide text-forest-deep bg-cream-2 border border-forest/10 px-2 py-1"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
