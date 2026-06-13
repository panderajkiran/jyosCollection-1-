import jcLogo from "@/assets/jc-logo.png.asset.json";

export function Footer() {
  const cols = [
    {
      title: "Atelier",
      links: ["The Craft", "Provenance", "Restoration", "Press"],
    },
    {
      title: "Collections",
      links: ["Bridal", "Polki", "Meenakari", "Bespoke"],
    },
    {
      title: "Connect",
      links: ["Jaipur Studio", "Mumbai", "London", "press@aurelia.in"],
    },
  ];

  return (
    <footer className="bg-[#850e35] pb-10 pt-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <a href="#top" className="group flex items-center gap-3 font-display text-xl font-medium tracking-tight">
              <span className="relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#f7e4d4] via-[#f0d2bd] to-[#e0b89a] p-[1.5px] shadow-[0_4px_18px_-4px_rgba(133,14,53,0.35)] transition-transform duration-500 group-hover:scale-105 sm:h-12 sm:w-12">
                <span className="flex h-full w-full items-center justify-center rounded-full bg-[#fbeee4] ring-1 ring-[#e8b4a0]/60">
                  <img
                    src={jcLogo.url}
                    alt="Jyo's Collection emblem"
                    className="h-9 w-9 rounded-full object-contain sm:h-10 sm:w-10"
                  />
                </span>
              </span>
              <span className="bg-gradient-to-r from-[#f7e4d4] via-[#f0d2bd] to-[#e0b89a] bg-clip-text font-display text-[1.35rem] font-semibold tracking-[0.01em] text-transparent drop-shadow-[0_1px_0_rgba(255,255,255,0.4)] sm:text-2xl">
                Jyo's Collection
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
              Heritage jewellery, hand-set in Jaipur since 1872. One piece, three hundred hours, six generations.
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <div className="text-[10px] uppercase tracking-[0.3em] text-white/60">
                {c.title}
              </div>
              <ul className="mt-5 space-y-3">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-white/80 transition-colors hover:text-white"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-white/20 pt-8 text-xs text-white/60 sm:flex-row sm:items-center">
          <div>© MMXXVI Aurelia Atelier · All rights reserved</div>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-white">Privacy</a>
            <a href="#" className="transition-colors hover:text-white">Terms</a>
            <a href="#" className="transition-colors hover:text-white">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
