import { cn } from "@/lib/utils";

export interface StickyCard {
  eyebrow?: string;
  title: string;
  description: string;
  imageUrl: string;
}

interface StickyFeatureSectionProps {
  cards: StickyCard[];
  className?: string;
}

/**
 * Sticky stacking cards: each card pins to the viewport, the next card
 * scrolls up and covers it. One image + one content block visible at a time.
 */
export function StickyFeatureSection({ cards, className }: StickyFeatureSectionProps) {
  return (
    <div className={cn("relative", className)}>
      {cards.map((card, index) => (
        <div
          key={index}
          className="sticky top-24 mb-8"
          style={{ zIndex: index + 1 }}
        >
          <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl border border-border bg-surface/60 shadow-luxe backdrop-blur-sm md:grid-cols-2">
            {/* Content */}
            <div className="flex flex-col justify-center gap-5 bg-[#850e35] p-8 sm:p-12 md:p-14">
              {card.eyebrow && (
                <span className="font-display text-5xl font-light text-gold sm:text-6xl">
                  {card.eyebrow}
                </span>
              )}
              <h3 className="font-display text-3xl font-light leading-tight text-white sm:text-4xl md:text-5xl">
                {card.title}
              </h3>
              <p className="max-w-md text-balance text-base leading-relaxed text-white/80">
                {card.description}
              </p>
            </div>

            {/* Image */}
            <div className="relative h-72 w-full overflow-hidden md:h-[28rem]">
              <img
                src={card.imageUrl}
                alt={card.title}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
