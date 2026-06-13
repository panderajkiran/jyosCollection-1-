import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { easeLuxe } from "@/lib/motion";
import bgAsset from "@/assets/testimonials-bg.png.asset.json";

const bgImage = bgAsset.url;

const quotes = [
  {
    quote:
      "I have worn jewels from Place Vendôme. Nothing compares to the weight, the warmth, the soul of an Aurelia piece.",
    name: "Isha Kapoor",
    title: "Editor-in-Chief, Vogue Bridal",
  },
  {
    quote:
      "It is a heirloom in the truest sense — my mother's necklace, my daughter's wedding. The same gold, the same hands.",
    name: "Maya Sundaram",
    title: "Patron, Mumbai",
  },
  {
    quote:
      "There is a stillness to these pieces. They do not ask for attention; the room gives it to them.",
    name: "Devika Rao",
    title: "Architect, Bangalore",
  },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  const next = () => setI((p) => (p + 1) % quotes.length);
  const prev = () => setI((p) => (p - 1 + quotes.length) % quotes.length);
  const q = quotes[i];

  return (
    <section id="testimonials" className="relative isolate overflow-hidden py-20 sm:py-28">
      {/* Background image */}
      <div
        aria-hidden
        className="absolute inset-0 z-0 scale-105 bg-cover bg-center opacity-60"
        style={{
          backgroundImage: `url(${bgImage})`,
          filter: "blur(1px) saturate(115%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 z-0 bg-gradient-to-b from-background/40 via-background/15 to-background/50"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8">
        <div className="relative mx-auto overflow-hidden rounded-[1.75rem] border border-white/60 bg-white/55 px-6 py-12 shadow-luxe backdrop-blur-2xl sm:px-10 sm:py-14 md:px-14 md:py-16">
          {/* Inner ornamental frame */}
          <div className="pointer-events-none absolute inset-3 rounded-[1.5rem] border border-primary/30" />

          {/* Eyebrow */}
          <div className="flex flex-col items-center text-center">
            <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.4em] text-foreground/70">
              <span className="h-px w-8 bg-primary/60" />
              In Their Words
              <span className="h-px w-8 bg-primary/60" />
            </span>
            <h2 className="mt-5 font-display text-balance text-4xl font-light leading-[1.05] text-foreground sm:text-5xl md:text-6xl">
              <span className="block">Worn by those</span>
              <span className="block">who know.</span>
            </h2>
          </div>

          {/* Quote */}
          <div className="relative mx-auto mt-10 max-w-2xl">
            <Quote
              className="pointer-events-none absolute -left-2 -top-5 h-14 w-14 text-primary/40 sm:-left-6 sm:h-16 sm:w-16"
              strokeWidth={1}
            />

            <div className="relative min-h-[180px]">
              <AnimatePresence mode="wait">
                <motion.figure
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.6, ease: easeLuxe }}
                  className="text-center"
                >
                  <blockquote className="font-display text-balance text-xl font-light leading-snug text-foreground sm:text-2xl md:text-3xl">
                    "{q.quote}"
                  </blockquote>
                  <figcaption className="mt-8 inline-flex flex-col items-center gap-1 rounded-lg bg-white/50 px-6 py-3 backdrop-blur-sm">
                    <div className="font-display text-lg text-foreground">{q.name}</div>
                    <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                      {q.title}
                    </div>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Controls — outside the card, right below the reviewer name */}
        <div className="mt-8 flex items-center justify-center gap-6">
          <button
            onClick={prev}
            aria-label="Previous"
            className="grid h-11 w-11 place-items-center rounded-full border border-foreground/20 bg-white/60 text-foreground/80 backdrop-blur transition-colors hover:border-primary/60 hover:text-primary"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
          </button>
          <div className="flex items-center gap-2">
            {quotes.map((_, k) => (
              <button
                key={k}
                onClick={() => setI(k)}
                aria-label={`Go to quote ${k + 1}`}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  k === i ? "w-8 bg-gold" : "w-1.5 bg-foreground/30"
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            aria-label="Next"
            className="grid h-11 w-11 place-items-center rounded-full border border-foreground/20 bg-white/60 text-foreground/80 backdrop-blur transition-colors hover:border-primary/60 hover:text-primary"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </section>

  );
}
