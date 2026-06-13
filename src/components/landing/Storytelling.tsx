import cuttingAsset from "@/assets/craft-cutting.jpg.asset.json";
import settingAsset from "@/assets/craft-setting.jpg.asset.json";
import polishingAsset from "@/assets/craft-polishing.jpg.asset.json";
import { StickyFeatureSection, type StickyCard } from "@/components/ui/sticky-scroll-cards-section";

const cutting = cuttingAsset.url;
const setting = settingAsset.url;
const polishing = polishingAsset.url;


const stages: StickyCard[] = [
  {
    eyebrow: "01",
    title: "Selection",
    description:
      "Each bead is meticulously hand-selected through a refined curation process, ensuring only the finest gems meet our luxury standards of brilliance, clarity, and symmetry. We source rare corals, premium beads, and natural stones, evaluating every piece for its uniqueness and artistic value.",
    imageUrl: cutting,
  },
  {
    eyebrow: "02",
    title: "Setting",
    description:
      "Each diamond is set using the timeless Kundan technique, a regal craft perfected in the Mughal courts and preserved through generations. This heritage setting transforms every piece into a symbol of refined luxury and enduring artistry.",
    imageUrl: setting,
  },
  {
    eyebrow: "03",
    title: "Finish",
    description:
      "Each piece is hand-polished with silk and gently warmed in traditional mustard oil, refining its natural brilliance. The result is a radiant finish where the shine is born from pure craftsmanship and friction, not artificial treatment.",
    imageUrl: polishing,
  },
];

/** Scroll-storytelling: one stage at a time, sticky stacking cards swap on scroll. */
export function Storytelling() {
  return (
    <section id="story" className="relative bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 max-w-2xl">
          <span className="mb-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-foreground/80">
            <span className="h-px w-8 bg-primary/50" />
            Three Hundred Hours
          </span>
          <h2 className="font-display text-balance text-4xl font-light leading-[1.05] sm:text-5xl md:text-6xl lg:text-7xl">
            From stone to <span className="italic text-gold">silhouette.</span>
          </h2>
        </div>

        <StickyFeatureSection cards={stages} />

        <div className="mt-10 text-xs uppercase tracking-[0.3em] text-foreground/80">
          ✦ The piece is ready.
        </div>
      </div>
    </section>
  );
}
