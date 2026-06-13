import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeading } from "./shared/SectionHeading";
import { Reveal } from "./shared/Reveal";

const faqs = [
  {
    q: "How long does a commissioned piece take?",
    a: "Between eight and fourteen weeks, depending on stone selection and complexity. Each piece is made for a single client; we never produce in parallel.",
  },
  {
    q: "Are the diamonds and emeralds certified?",
    a: "Yes. Every piece ships with a GIA/IGI certificate for each significant stone, plus an Aurelia signed provenance card with the artisan's seal.",
  },
  {
    q: "Do you ship internationally?",
    a: "We ship insured and white-glove to 32 countries, with in-person hand delivery available in Mumbai, Delhi, London, Dubai and New York.",
  },
  {
    q: "What is your restoration policy?",
    a: "Complimentary cleaning, re-stringing and re-polishing — for life, for every generation that holds the piece. Just bring it home.",
  },
  {
    q: "Can the design be customised?",
    a: "Every Aurelia commission begins with a private studio session. We design with you, for you. The pieces shown online are starting points.",
  },
];

export function FAQ() {
  const [openItem, setOpenItem] = useState<string>("");

  return (
    <section className="relative pt-10 pb-20 sm:pt-14 sm:pb-24">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <SectionHeading eyebrow="Questions" title="Before you commission." />

        <Reveal delay={0.2} className="mt-12">
          <Accordion
            type="single"
            collapsible
            value={openItem}
            onValueChange={setOpenItem}
            className="w-full"
          >
            {faqs.map((f, i) => {
              const value = `item-${i}`;
              const isOpen = openItem === value;
              return (
                <AccordionItem
                  key={i}
                  value={value}
                  onMouseEnter={() => setOpenItem(value)}
                  className={`group rounded-md border-b border-border px-4 transition-colors duration-300 last:border-b-0 hover:bg-[#850e35] ${
                    isOpen ? "bg-[#850e35]" : ""
                  }`}
                >
                  <AccordionTrigger
                    className={`font-display py-6 text-left text-xl font-light transition-colors duration-300 hover:no-underline group-hover:text-white sm:text-2xl ${
                      isOpen ? "text-white" : "text-foreground"
                    } [&>svg]:group-hover:text-white/80`}
                  >
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent
                    className={`pb-6 text-base leading-relaxed transition-colors duration-300 group-hover:text-white/85 ${
                      isOpen ? "text-white/85" : "text-muted-foreground"
                    }`}
                  >
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
