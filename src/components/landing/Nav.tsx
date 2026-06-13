import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Gem, Hammer, BookOpen, CalendarCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { ExpandableTabs } from "@/components/ui/expandable-tabs";
import jcLogo from "@/assets/jc-logo.png.asset.json";

const tabs = [
  { title: "Collection", icon: Gem, href: "#features" },
  { title: "Craft", icon: Hammer, href: "#story" },
  
  { title: "Journal", icon: BookOpen, href: "#testimonials" },
  { type: "separator" as const },
  { title: "Book Viewing", icon: CalendarCheck, href: "#cta" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "py-3" : "py-5",
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 transition-all duration-500 sm:px-8",
          scrolled && "max-w-6xl",
        )}
      >
        <div
          className={cn(
            "flex w-full items-center justify-between gap-10 rounded-full transition-all duration-500",
            scrolled ? "glass shadow-luxe px-5 py-2.5" : "px-0 py-0",
          )}
        >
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
            <span className="bg-gradient-to-r from-[#7a0d30] via-[#a31f4a] to-[#7a0d30] bg-clip-text font-display text-[1.35rem] font-semibold tracking-[0.01em] text-transparent drop-shadow-[0_1px_0_rgba(255,255,255,0.4)] sm:text-2xl">
              Jyo's Collection
            </span>
          </a>
          <div
            className={cn(
              "ml-auto hidden md:block rounded-full px-2 py-1 transition-all duration-500",
              scrolled ? "" : "glass",
            )}
          >
            <ExpandableTabs tabs={tabs} activeColor="text-gold" />
          </div>
        </div>
      </div>
    </motion.header>
  );
}
