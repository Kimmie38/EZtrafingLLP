import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactDetail from "@/components/ContactDetail";

export const metadata: Metadata = {
  title: "Contact | EZ Trading LLP",
  description: "Start an inquiry with EZ Trading LLP's trading desk in Almaty, Kazakhstan.",
};

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Contact"
        title="Let's structure your next supply arrangement."
        desc="Tell us the product, volume, destination and timing — our desk will respond with suitable options."
        image="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2400&auto=format&fit=crop"
      />
      <ContactDetail />
    </main>
  );
}
