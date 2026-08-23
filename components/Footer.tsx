"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";

const LINKS = [
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "How We Trade", href: "/how-we-trade" },
  { label: "Markets", href: "/markets" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-forest-deep text-cream">
      <div className="mx-auto max-w-7xl px-6 pt-24 pb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-3 gap-12 pb-16 border-b border-cream/10"
        >
          <div>
            <h2 className="font-display font-semibold text-3xl leading-tight max-w-xs">
              Let&apos;s structure your next supply arrangement.
            </h2>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 bg-gold text-forest-deep font-mono text-xs font-semibold uppercase tracking-widest px-6 py-4 hover:bg-gold-light transition-colors"
            >
              Start an Inquiry
            </Link>
          </div>

          <div className="font-mono text-sm space-y-4">
            <p className="text-gold uppercase tracking-widest text-xs mb-2">Navigate</p>
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="block text-cream/70 hover:text-gold">
                {l.label}
              </Link>
            ))}
          </div>

          <div className="space-y-5 font-mono text-sm">
            <p className="text-gold uppercase tracking-widest text-xs mb-2">Reach Us</p>
            <div className="flex items-start gap-3">
              <MapPin className="text-gold shrink-0 mt-0.5" size={18} />
              <span className="text-cream/70">Almaty, Kazakhstan</span>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="text-gold shrink-0 mt-0.5" size={18} />
              <a href="mailto:sales@eztradingllp.com" className="text-cream/70 hover:text-gold">
                sales@eztradingllp.com
              </a>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="text-gold shrink-0 mt-0.5" size={18} />
              <a
                href="https://wa.me/19176198985"
                target="_blank"
                rel="noreferrer"
                className="text-cream/70 hover:text-gold"
              >
                +1 917 619 8985
              </a>
            </div>
          </div>
        </motion.div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <span className="font-display font-bold text-cream">
            EZ<span className="text-gold">TRADING</span>
          </span>
          <p className="font-mono text-xs text-cream/40 uppercase tracking-widest">
            © {new Date().getFullYear()} EZ Trading LLP — All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
