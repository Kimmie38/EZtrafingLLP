"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const LINKS = [
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "How We Trade", href: "/how-we-trade" },
  { label: "Markets", href: "/markets" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-forest-deep/95 backdrop-blur-md py-3 shadow-lg shadow-black/20"
          : "bg-gradient-to-b from-forest-deep/70 via-forest-deep/30 to-transparent py-6"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 text-cream hover:opacity-90 transition-opacity">
          <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-full p-1.5 shadow-sm shadow-black/20">
            <img
              src="/images/logollp.png"
              alt="EZ Trading LLP logo"
              className="h-11 w-11 object-contain rounded-full"
            />
          </div>
          <span className="font-display font-bold text-lg tracking-tight text-cream leading-none">
            EZ<span className="text-gold">TRADING</span>
          </span>
        </Link>

        <ul className="hidden md:flex items-center gap-8 font-mono text-sm uppercase tracking-[0.18em]">
          {LINKS.map((l) => {
            const active = pathname === l.href;
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`transition-colors ${
                    active ? "text-gold" : "text-cream/80 hover:text-gold"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <Link
          href="/contact"
          className="hidden md:inline-flex items-center bg-gold text-forest-deep text-xs font-mono font-semibold uppercase tracking-[0.18em] px-5 py-2.5 hover:bg-gold-light transition-colors"
        >
          Request a Quote
        </Link>

        <button
          className="md:hidden text-cream"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-forest-deep px-6 py-6 flex flex-col gap-5 font-mono text-sm uppercase tracking-widest"
        >
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-cream/80 hover:text-gold">
              {l.label}
            </Link>
          ))}
          <Link href="/contact" onClick={() => setOpen(false)} className="text-gold">
            Request a Quote
          </Link>
        </motion.div>
      )}
    </motion.header>
  );
}
