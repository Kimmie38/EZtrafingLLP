"use client";

import { motion } from "framer-motion";

export default function PageHero({
  eyebrow,
  title,
  desc,
  image,
}: {
  eyebrow: string;
  title: string;
  desc: string;
  image: string;
}) {
  return (
    <section className="relative h-[62vh] min-h-[420px] flex items-end overflow-hidden bg-black/80">
      <motion.img
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-transparent to-black/30" />

      <div className="relative z-10 mx-auto max-w-7xl w-full px-6 pb-16 pt-32">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="font-mono text-xs uppercase tracking-[0.25em] text-gold mb-5"
        >
          {eyebrow}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.32, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-semibold text-4xl sm:text-5xl md:text-6xl text-cream leading-[1.05] max-w-3xl"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.48, duration: 0.6 }}
          className="mt-6 max-w-xl text-cream/75 text-base sm:text-lg leading-relaxed"
        >
          {desc}
        </motion.p>
      </div>
    </section>
  );
}
