import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import About from "@/components/About";
import Products from "@/components/Products";
import Process from "@/components/Process";
import Markets from "@/components/Markets";
import Assurance from "@/components/Assurance";
import Faq from "@/components/Faq";

export default function Home() {
  return (
    <main>
      <Hero />
      <Ticker />
      <About />
      <Products />
      <Process />
      <Markets />
      <Assurance />
      <Faq />
    </main>
  );
}
