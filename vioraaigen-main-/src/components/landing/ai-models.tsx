import { motion } from "framer-motion";
import model1 from "@/assets/model-portrait-1.jpg";
import model2 from "@/assets/model-portrait-2.jpg";

export function AIModels() {
  return (
    <section id="ai-models" className="px-6 py-28 md:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center gap-16 md:flex-row">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="w-full space-y-8 md:w-1/2"
          >
            <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-brand-black/40">
              ( 01 ) AI Models
            </span>
            <h2 className="font-serif text-4xl leading-tight text-brand-black md:text-6xl">
              Advanced AI <span className="italic">model generation</span>.
            </h2>
            <p className="text-base font-light leading-relaxed text-brand-black/60 md:text-lg">
              Cast your brand's unique face. Our proprietary engine produces diverse, high-fidelity
              models that mirror your identity across every market — without travel, studios, or
              schedules.
            </p>
            <ul className="space-y-4 pt-4 text-xs uppercase tracking-[0.2em] text-brand-black">
              {[
                "Custom Ethnicity & Features",
                "Dynamic Lighting Controls",
                "Infinite Pose Library",
                "Consistent Brand Identity",
              ].map((i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="size-1.5 rounded-full bg-brand-black" /> {i}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="grid w-full grid-cols-2 gap-4 md:w-1/2"
          >
            <img
              src={model1}
              alt="AI-generated fashion model portrait"
              loading="lazy"
              width={800}
              height={1200}
              className="aspect-[2/3] w-full rounded-2xl object-cover outline-1 -outline-offset-1 outline-brand-black/10"
            />
            <img
              src={model2}
              alt="AI-generated fashion model portrait"
              loading="lazy"
              width={800}
              height={1200}
              className="mt-12 aspect-[2/3] w-full rounded-2xl object-cover outline-1 -outline-offset-1 outline-brand-black/10"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}