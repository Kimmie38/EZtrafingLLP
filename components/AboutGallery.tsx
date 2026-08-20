"use client";

import { motion } from "framer-motion";

const IMAGES = [
  "https://images.unsplash.com/photo-1610375461369-d613b564f4c4?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1454165833767-027ac4ecf1d3?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1518709268805-4e9042af2176?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1610028926110-ba97cf3a6afd?q=80&w=1200&auto=format&fit=crop",
];

export default function AboutGallery() {
  return (
    <section className="bg-cream pb-24 md:pb-32">
      <div className="mx-auto max-w-7xl px-6 grid grid-cols-2 md:grid-cols-5 gap-4 h-[420px]">
        {IMAGES.map((src, i) => (
          <motion.div
            key={src}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className={`relative overflow-hidden ${i === 0 ? "col-span-2 row-span-2" : ""}`}
          >
            <img src={src} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
