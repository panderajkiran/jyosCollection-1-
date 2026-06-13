import { createFileRoute } from "@tanstack/react-router";
import { LenisProvider } from "@/components/smooth-scroll/LenisProvider";
import { Nav } from "@/components/landing/Nav";
import { Hero } from "@/components/landing/Hero";
import { Marquee } from "@/components/landing/Marquee";
import { Features } from "@/components/landing/Features";
import { Storytelling } from "@/components/landing/Storytelling";
import { Testimonials } from "@/components/landing/Testimonials";
import { Comparison } from "@/components/landing/Comparison";
import { FAQ } from "@/components/landing/FAQ";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aurelia — Heritage Kundan Polki Necklaces, Hand-Set in Jaipur" },
      {
        name: "description",
        content:
          "Hand-set kundan and uncut polki gold necklaces, crafted over 300 hours by sixth-generation artisans of Jaipur. Bridal heirlooms, by appointment.",
      },
      { property: "og:title", content: "Aurelia — Heritage Kundan Polki Necklaces" },
      {
        property: "og:description",
        content:
          "22-karat gold, uncut polki diamonds, three hundred hours per piece. Heirloom jewellery hand-set in Jaipur.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <LenisProvider>
      <main className="relative bg-background text-foreground">
        <Nav />
        <Hero />
        <Marquee />
        <Features />
        <Storytelling />
        <Testimonials />
        <Comparison />
        <FAQ />
        <FinalCTA />
        <Footer />
      </main>
    </LenisProvider>
  );
}
