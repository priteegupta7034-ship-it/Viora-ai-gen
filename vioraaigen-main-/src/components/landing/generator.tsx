import { motion } from "framer-motion";
import garment from "@/assets/garment-render.jpg";

export function Generator() {
  return (
    <section className="bg-brand-black px-6 py-28 text-brand-white md:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center gap-16 md:flex-row">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="w-full space-y-8 md:w-1/2"
          >
            <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-brand-white/40">
              ( 03 ) AI Clothing Design Generator
            </span>
            <h2 className="font-serif text-4xl leading-tight md:text-6xl">
              From prompt to <span className="italic">production-ready</span>.
            </h2>
            <p className="text-base font-light leading-relaxed text-brand-white/60 md:text-lg">
              Sketch a silhouette, type a phrase, or upload a mood — receive dozens of refined
              garment iterations in seconds. Then dial in fabric, color, and structure with surgical
              precision.
            </p>
            <div className="rounded-2xl border border-brand-white/10 bg-brand-white/5 p-6 backdrop-blur">
              <div className="mb-3 text-[10px] uppercase tracking-[0.25em] text-brand-white/40">
                Prompt
              </div>
              <div className="font-serif text-lg italic text-brand-white/90">
                "Oversized tailored wool coat, sharp lapels, dropped shoulder, FW palette."
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="w-full md:w-1/2"
          >
            <div className="relative overflow-hidden rounded-2xl border border-brand-white/10">
              <img
                src={garment}
                alt="AI-generated luxury coat render"
                loading="lazy"
                width={1200}
                height={900}
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute right-4 top-4 rounded-full bg-brand-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-brand-white backdrop-blur">
                Render · v04
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}