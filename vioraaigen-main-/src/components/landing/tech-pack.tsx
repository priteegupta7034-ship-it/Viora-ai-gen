import { motion } from "framer-motion";
import spec from "@/assets/techpack-spec.jpg";

const steps = [
  { n: "01", t: "Auto-generated flats", d: "Front, back, side technical drawings rendered to spec." },
  { n: "02", t: "Bill of Materials", d: "Fabrics, trims, notions calculated and itemized." },
  { n: "03", t: "Grading & patterns", d: "Size-graded pattern files ready for the cutting room." },
  { n: "04", t: "Direct to factory", d: "Export to leading manufacturing partners in one click." },
];

export function TechPack() {
  return (
    <section className="px-6 py-28 md:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center gap-16 md:flex-row">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2"
          >
            <img
              src={spec}
              alt="Technical spec sheet of a jacket"
              loading="lazy"
              width={1200}
              height={900}
              className="aspect-[4/3] w-full rounded-2xl object-cover outline-1 -outline-offset-1 outline-brand-black/10"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="w-full space-y-8 md:w-1/2"
          >
            <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-brand-black/40">
              ( 04 ) Tech Pack & Manufacturing
            </span>
            <h2 className="font-serif text-4xl leading-tight text-brand-black md:text-6xl">
              Designed to be <span className="italic">made</span>.
            </h2>
            <p className="text-base font-light leading-relaxed text-brand-black/60 md:text-lg">
              Every render comes with a manufacturer-ready tech pack. No translation step, no lost
              detail — just garments your factory can produce on the first run.
            </p>
            <div className="grid grid-cols-1 gap-px overflow-hidden border border-brand-black/10 bg-brand-black/10 sm:grid-cols-2">
              {steps.map((s) => (
                <div key={s.n} className="bg-brand-white p-6">
                  <div className="mb-3 font-serif text-xs italic text-brand-black/50">{s.n}</div>
                  <div className="mb-2 text-sm font-medium text-brand-black">{s.t}</div>
                  <div className="text-xs text-brand-black/55">{s.d}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}