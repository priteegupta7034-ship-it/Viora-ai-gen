import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const items = [
  {
    q: "Who owns the designs generated on VIORA?",
    a: "You do. All renders, models, and tech packs produced on your account are fully owned by your brand, with commercial licensing included on every plan.",
  },
  {
    q: "How accurate are the tech pack measurements?",
    a: "Our spec engine produces manufacturer-ready packs with 99.4% pattern accuracy across standard size runs, validated against industry grading standards.",
  },
  {
    q: "Can I train the model on my brand archive?",
    a: "Yes — Atelier and Maison plans include private brand-specific training so generated models and garments reflect your house identity.",
  },
  {
    q: "Which manufacturers do you integrate with?",
    a: "We export to leading global production partners and any factory that accepts standard PDF tech packs, DXF patterns, or PLM imports.",
  },
  {
    q: "Is my creative data private?",
    a: "Always. Your prompts, references, and generated outputs are encrypted, never used to train shared models, and never exposed to other accounts.",
  },
  {
    q: "Do you offer onboarding for our team?",
    a: "Atelier and Maison plans include dedicated onboarding, workflow design, and ongoing creative-team training.",
  },
];

export function FAQ() {
  return (
    <section id="contact" className="bg-brand-gray px-6 py-28 md:py-40">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <span className="mb-6 block text-[10px] font-medium uppercase tracking-[0.3em] text-brand-black/40">
            FAQ
          </span>
          <h2 className="font-serif text-4xl text-brand-black md:text-6xl">
            Questions, <span className="italic">answered</span>.
          </h2>
        </motion.div>

        <Accordion type="single" collapsible className="w-full">
          {items.map((it, i) => (
            <AccordionItem
              key={it.q}
              value={`item-${i}`}
              className="border-b border-brand-black/10"
            >
              <AccordionTrigger className="py-6 text-left font-serif text-xl text-brand-black hover:no-underline">
                {it.q}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-sm leading-relaxed text-brand-black/60">
                {it.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}