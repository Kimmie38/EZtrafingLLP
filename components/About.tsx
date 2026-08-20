"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
};

export default function About() {
  return (
    <section className="bg-cream py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-12 gap-12 items-center">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="md:col-span-6 relative h-[420px] overflow-hidden"
        >
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop"
            alt="Industrial energy infrastructure"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/40 to-transparent" />
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          transition={{ delay: 0.15 }}
          className="md:col-span-6 space-y-6"
        >
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-gold-dim">
            About EZ Trading
          </p>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl leading-tight text-forest-deep">
            A trading desk built to make energy sourcing straightforward.
          </h2>
          <p className="text-mist text-base sm:text-lg leading-relaxed">
            EZ Trading LLP is a commodity trading and energy supply company
            based in Almaty, Kazakhstan — facilitating the connection between
            qualified buyers and suitable suppliers of petroleum products and
            energy commodities across international markets.
          </p>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-forest-deep border-b border-forest-deep/30 pb-1 hover:text-gold-dim hover:border-gold-dim transition-colors"
          >
            More About Us
            <ArrowUpRight size={14} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
