import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { SectionHeading } from "./shared/SectionHeading";
import { stagger, fadeUp } from "@/lib/motion";

const rows = [
  ["Gold purity", "22-karat, certified", "18K or lower, often unmarked"],
  ["Stones", "Uncut Polki, real Kundan setting", "Lab-cut, glued imitations"],
  ["Craftsmanship", "300+ hours, single artisan", "Machine-stamped, assembled"],
  ["Provenance", "Signed certificate & archive", "None"],
  ["Restoration", "Lifetime, complimentary", "Not offered"],
];

export function Comparison() {
  return (
    <section className="relative bg-surface/20 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="The Difference"
          title={"Heirloom, not\naccessory."}
          subtitle="A side-by-side of what separates a piece you keep from a piece you replace."
        />

        <motion.div
          variants={stagger(0.05, 0.06)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-12 overflow-hidden rounded-3xl border border-border bg-background/60 backdrop-blur-xl"
        >
          {/* Header */}
          <div className="grid grid-cols-[1.2fr_1fr_1fr] border-b border-border bg-[#ee6983] px-4 py-5 text-xs uppercase tracking-[0.3em] text-white/90 sm:px-8 sm:py-6 sm:text-sm">
            <div></div>
            <div className="text-center font-display text-lg normal-case tracking-normal text-white sm:text-xl">
              Aurelia
            </div>
            <div className="text-center font-display text-lg normal-case tracking-normal text-white/80 sm:text-xl">
              Mass Market
            </div>
          </div>

          {rows.map(([label, ours, theirs], idx) => (
            <motion.div
              key={label}
              variants={fadeUp}
              className={`grid grid-cols-[1.2fr_1fr_1fr] items-center gap-2 px-4 py-5 sm:px-8 sm:py-6 ${
                idx !== rows.length - 1 ? "border-b border-border/50" : ""
              }`}
            >
              <div className="text-base font-medium tracking-tight text-foreground/90 sm:text-lg">{label}</div>
              <div className="flex items-center justify-center gap-2.5 text-center text-sm text-foreground sm:text-base">
                <Check className="h-5 w-5 shrink-0 text-[#b85c68]" strokeWidth={2} />
                <span className="hidden sm:inline">{ours}</span>
              </div>
              <div className="flex items-center justify-center gap-2.5 text-center text-sm text-muted-foreground sm:text-base">
                <X className="h-5 w-5 shrink-0 text-muted-foreground/50" strokeWidth={2} />
                <span className="hidden sm:inline">{theirs}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Mobile details list */}
        <div className="mt-6 space-y-3 sm:hidden">
          {rows.map(([label, ours]) => (
            <div key={label} className="rounded-xl border border-border/60 bg-surface/30 p-4 text-sm">
              <div className="font-medium text-muted-foreground">{label}</div>
              <div className="mt-1.5 text-foreground">{ours}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
