const words = [
  "Kundan",
  "Polki",
  "22K Gold",
  "Jaipur",
  "Meenakari",
  "Heritage",
  "Hand-set",
  "Uncut Diamond",
  "Pearl Drop",
  "Bespoke",
];

export function Marquee() {
  const loop = [...words, ...words];
  return (
    <section className="relative border-y border-border/60 py-6 overflow-hidden" style={{ backgroundColor: '#850e35' }}>
      <div className="max-w-sm min-w-[200px] mx-auto relative">
        <div className="flex animate-marquee whitespace-nowrap will-change-transform">
          {loop.map((w, i) => (
            <span
              key={i}
              className="font-display mx-10 inline-flex items-center gap-10 text-3xl font-light tracking-tight sm:text-4xl md:text-5xl"
              style={{ color: '#F8E7E3' }}
            >
              {w}
              <span style={{ color: '#F8E7E3', opacity: 0.5 }}>✦</span>
            </span>
          ))}
        </div>
        {/* Fade edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r to-transparent" style={{ background: 'linear-gradient(to right, #850e35, transparent)' }} />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l to-transparent" style={{ background: 'linear-gradient(to left, #850e35, transparent)' }} />
      </div>
    </section>
  );
}
