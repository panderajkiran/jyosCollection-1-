import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import heroMannequin from "@/assets/hero-mannequin.png";
import { ParticleField } from "./shared/ParticleField";
import { easeLuxe } from "@/lib/motion";

/**
 * Hero — HUSH-inspired editorial layout.
 * Oversized display word sits BEHIND the product mannequin, creating a 3D depth effect.
 * Mouse parallax + scroll parallax keep the composition cinematic.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = { stiffness: 80, damping: 20, mass: 0.6 };
  const sx = useSpring(mx, spring);
  const sy = useSpring(my, spring);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const productY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const productScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const bgTextY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const bgTextScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 100]);

  const onMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    mx.set(x * 24);
    my.set(y * 24);
  };

  return (
    <section
      ref={ref}
      id="top"
      onMouseMove={onMove}
      className="relative isolate flex min-h-[100svh] w-full flex-col overflow-hidden grain"
    >
      {/* Soft radial glow */}
      <motion.div
        style={{ y: glowY }}
        className="pointer-events-none absolute left-1/2 top-1/2 -z-20 h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-[50%] rounded-full animate-glow-pulse"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(248,231,227,0.9) 0%, rgba(234,187,193,0.5) 40%, transparent 75%)",
            filter: "blur(60px)",
          }}
        />
      </motion.div>

      {/* Vignette */}
      <div
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 45%, rgba(241,202,206,0.55) 100%)",
        }}
      />

      <ParticleField className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />

      {/* Top nav-row badge / breadcrumb spacing handled by global Nav */}

      {/* Stage: oversized word + product, perfectly centered */}
      <div className="relative z-0 flex flex-1 items-center justify-center pt-12 sm:pt-16 md:pt-20">
        {/* Oversized word BEHIND the mannequin */}
        <motion.h1
          style={{ y: bgTextY, scale: bgTextScale }}
          className="pointer-events-none absolute inset-x-0 top-1/2 -z-[1] -translate-y-1/2 select-none text-center font-display font-light leading-[0.85] tracking-tighter text-foreground/90"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: easeLuxe, delay: 0.3 }}
        >
          <span className="block text-[22vw] sm:text-[20vw] md:text-[18vw] lg:text-[16vw]">
            your<span className="italic text-gold">choice</span>
          </span>
        </motion.h1>

        {/* Mannequin product in FRONT */}
        <motion.div
          style={{
            x: sx,
            y: useTransform([sy, productY], ([a, b]) => (a as number) + (b as number)),
            scale: productScale,
          }}
          className="relative z-10 w-[min(92vw,860px)]"
        >
          <motion.img
            src={heroMannequin}
            alt="Aurelia heritage kundan polki pearl necklace on white display bust"
            width={1366}
            height={768}
            className="h-auto w-full select-none animate-float-slow"
            style={{
              filter:
                "drop-shadow(0 60px 60px rgba(91,46,46,0.28)) drop-shadow(0 25px 25px rgba(201,124,132,0.25))",
            }}
            draggable={false}
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.6, ease: easeLuxe, delay: 0.5 }}
          />
        </motion.div>
      </div>

      {/* Bottom row — editorial caption */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 gap-8 px-5 pb-16 sm:px-8 md:grid-cols-[1.2fr_1fr] md:gap-16 md:items-end md:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: easeLuxe, delay: 1.0 }}
          className="md:col-span-1"
        >
          <p className="mb-1 text-[10px] uppercase tracking-[0.3em] text-[#850e35]/80">
            About us
          </p>
          <p className="font-display text-xl font-medium text-[#850e35]">
            Heritage Atelier
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: easeLuxe, delay: 1.1 }}
          className="max-w-md text-justify text-sm leading-relaxed sm:text-base md:col-span-1"
          style={{ color: '#3A2A2A' }}
        >
          We curate an exclusive range of beads, corals, pumpkins, and Monalisa designs, each crafted with refined artistry and attention to detail. Every element is fully customizable in color, form, and finish, offering a truly bespoke experience.
        </motion.p>
      </div>
    </section>
  );
}
