"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send } from "lucide-react";

export default function ContactDetail() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error || "Unable to send message.");
      }

      form.reset();
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to send message.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-5 gap-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="md:col-span-2 space-y-10"
        >
          <div className="relative h-64 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1524055988636-436cfa46e59e?q=80&w=1200&auto=format&fit=crop"
              alt="Almaty, Kazakhstan"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          <div className="space-y-6 font-mono text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="text-gold-dim shrink-0 mt-0.5" size={18} />
              <span className="text-mist">Almaty, Kazakhstan</span>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="text-gold-dim shrink-0 mt-0.5" size={18} />
              <a href="mailto:sales@eztradingllp.com" className="text-mist hover:text-gold-dim">
                sales@eztradingllp.com
              </a>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="text-gold-dim shrink-0 mt-0.5" size={18} />
              <a
                href="https://wa.me/19176198985"
                target="_blank"
                rel="noreferrer"
                className="text-mist hover:text-gold-dim"
              >
                +1 917 619 8985
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="md:col-span-3"
        >
          {submitted ? (
            <div className="border border-forest/15 bg-cream-2 p-10">
              <h3 className="font-display text-2xl text-forest-deep mb-3">Inquiry received.</h3>
              <p className="text-mist">
                Your message has been sent to the sales team and they will get back to you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <Field label="Full Name" name="name" />
                <Field label="Company" name="company" />
                <Field label="Email" name="email" type="email" />
                <Field label="Phone" name="phone" />
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <Field label="Product" name="product" placeholder="e.g. EN590 Diesel" />
                <Field label="Volume" name="volume" placeholder="e.g. 5,000 MT" />
              </div>
              <div>
                <label className="font-mono text-xs uppercase tracking-widest text-forest-deep mb-2 block">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={5}
                  placeholder="Destination, timing, and any other detail that helps us respond accurately."
                  className="w-full bg-white border border-forest/15 px-4 py-3 text-charcoal placeholder:text-mist/60 focus:outline-none focus:border-gold-dim transition-colors"
                />
              </div>
              {error ? (
                <p className="text-red-600 font-mono text-xs uppercase tracking-widest">{error}</p>
              ) : null}
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 bg-gold text-forest-deep font-mono text-xs font-semibold uppercase tracking-widest px-6 py-4 hover:bg-gold-light transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Sending..." : "Send Inquiry"}
                <Send size={14} />
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="font-mono text-xs uppercase tracking-widest text-forest-deep mb-2 block">
        {label}
      </label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        className="w-full bg-white border border-forest/15 px-4 py-3 text-charcoal placeholder:text-mist/60 focus:outline-none focus:border-gold-dim transition-colors"
      />
    </div>
  );
}
