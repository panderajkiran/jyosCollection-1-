import { motion } from "framer-motion";
import { Gem, Hammer, ShieldCheck } from "lucide-react";
import { SectionHeading } from "./shared/SectionHeading";
import { stagger, fadeUp, easeLuxe } from "@/lib/motion";
import kundanImg from "@/assets/feature-bangles.jpg.asset.json";
import atelierImg from "@/assets/feature-pendants.jpg.asset.json";
import lifetimeImg from "@/assets/feature-necklace.jpg.asset.json";

const features = [
  {
    icon: Gem,
    title: "Hand-set Kundan",
    body: "Each uncut diamond is hand-cradled in 24K gold foil, set petal by petal across hundreds of hours.",
    image: kundanImg.url,
  },
  {
    icon: Hammer,
    title: "22-Karat Atelier",
    body: "Poured, drawn and hammered in our Jaipur atelier — by artisans of the same family since 1872.",
    image: atelierImg.url,
  },
  {
    icon: ShieldCheck,
    title: "Lifetime of Craft",
    body: "A signed certificate, a private archive, and complimentary restoration — for every generation that wears it.",
    image: lifetimeImg.url,
  },
];


export function Features() {
  return (
    <section id="features" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="The Craft"
          title={"Built to outlive\ntrends, and us."}
          subtitle="Three principles guide every piece that leaves the atelier."
        />

        <motion.div
          variants={stagger(0.1, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-20 grid gap-6 md:grid-cols-3"
        >
          {features.map((f) => (
            <motion.article
              key={f.title}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.5, ease: easeLuxe }}
              className="group relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-border bg-[#1a0d0d] shadow-luxe"
            >
              {/* Background image - fully contained so nothing is cropped */}
              <img
                src={f.image}
                alt={f.title}
                loading="lazy"
                width={1920}
                height={1080}
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-[1200ms] ease-out group-hover:scale-105"
              />



              {/* Permanent subtle bottom gradient (for icon legibility) */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />

              {/* Hover overlay — dark wine tint only at the bottom where text sits */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#4a0820] via-[#4a0820]/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-95" />

              {/* Icon — always visible */}
              <div className="absolute left-6 top-6 z-10 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/30 bg-white/15 backdrop-blur-md">
                <f.icon className="h-5 w-5 text-white" strokeWidth={1.4} />
              </div>

              {/* Title sits above body; body expands upward on hover, lifting the title with it */}
              <div className="absolute inset-x-0 bottom-0 z-10 p-6">
                <h3 className="font-display text-3xl font-light text-white drop-shadow-lg">
                  {f.title}
                </h3>
                <div className="grid grid-rows-[0fr] opacity-0 transition-all duration-500 ease-out group-hover:mt-4 group-hover:grid-rows-[1fr] group-hover:opacity-100">
                  <div className="overflow-hidden">
                    <p className="text-base leading-relaxed text-white/90">
                      {f.body}
                    </p>
                    <div className="mt-6 h-px w-12 bg-gradient-to-r from-white/80 to-transparent" />
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
