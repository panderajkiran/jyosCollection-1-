import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { GoldButton } from "./shared/GoldButton";
import { Reveal } from "./shared/Reveal";
import ctaBg from "@/assets/cta-bg.jpg.asset.json";

export function FinalCTA() {
  return (
    <section id="cta" className="relative isolate overflow-hidden py-16 sm:py-24">
      {/* Background image */}
      <div className="pointer-events-none absolute inset-0 -z-20">
        <img
          src={ctaBg.url}
          alt=""
          className="h-full w-full object-cover"
        />
        {/* Royal tint + readability overlays */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(243,216,219,0.55) 0%, rgba(133,14,53,0.35) 55%, rgba(91,46,46,0.75) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(255,255,255,0.25) 0%, transparent 60%)",
          }}
        />
      </div>

      {/* Halo */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute left-1/2 top-1/2 h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 animate-glow-pulse rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(232,180,160,0.35) 0%, transparent 65%)",
            filter: "blur(60px)",
          }}
        />
      </div>

      <div className="relative mx-auto flex max-w-5xl flex-col items-center px-5 text-center sm:px-8">
        <Reveal>
          <span className="mb-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.3em] text-[#2d0a0a]" style={{ textShadow: "0 1px 4px rgba(255,255,255,0.35)" }}>
            <span className="h-px w-8 bg-[#2d0a0a]/70" />
            By Appointment
          </span>
        </Reveal>
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-balance text-5xl font-normal leading-[1.02] tracking-tight text-white sm:text-7xl md:text-8xl lg:text-[8.5rem]"
          style={{
            textShadow:
              "0 2px 0 rgba(45,10,10,0.4), 0 6px 24px rgba(0,0,0,0.65), 0 1px 2px rgba(0,0,0,0.55)",
          }}
        >
          Begin your{" "}
          <span
            className="italic font-light"
            style={{
              background:
                "linear-gradient(135deg, #fff1d6 0%, #f0c79a 45%, #c9a84c 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.45))",
            }}
          >
            heirloom.
          </span>
        </motion.h2>
        <Reveal delay={0.2}>
          <p
            className="mx-auto mt-8 max-w-md text-base leading-relaxed text-white/90 sm:text-lg"
            style={{ textShadow: "0 2px 12px rgba(0,0,0,0.55)" }}
          >
            Private studio sessions in Jaipur, Mumbai and Delhi. Virtual viewings worldwide.
          </p>
        </Reveal>
        <Reveal delay={0.3} className="mt-12">
          <GoldButton>
            Request an Appointment <ArrowRight className="h-4 w-4" />
          </GoldButton>
        </Reveal>
      </div>
    </section>
  );
}
