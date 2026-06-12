import { motion } from "framer-motion";

const features = [
  {
    n: "01",
    t: "AI Clothing Generator",
    d: "Transform sketches or text prompts into high-resolution garment renders ready for review.",
  },
  {
    n: "02",
    t: "Virtual Try-On",
    d: "Hyper-realistic fabric draping on any AI or real model with physics-aware simulation.",
  },
  {
    n: "03",
    t: "AI Model Casting",
    d: "Generate diverse, brand-aligned models for global campaigns without the studio overhead.",
  },
  {
    n: "04",
    t: "Smart Tech Packs",
    d: "Automated spec sheets, BOMs, and pattern files exported directly to your manufacturer.",
  },
];

export function FeaturesGrid() {
  return (
    <section id="features" className="bg-brand-black py-28 text-brand-white md:py-40">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-20 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end"
        >
          <h2 className="max-w-2xl font-serif text-4xl leading-tight md:text-6xl">
            One platform for the entire <span className="italic">creative cycle</span>.
          </h2>
          <p className="max-w-sm text-sm text-brand-white/50">
            Replace fragmented tools, mood boards, and weeks of sampling with a single integrated
            AI studio.
          </p>
        </motion.div>

        <div className="grid gap-px overflow-hidden border border-brand-white/10 bg-brand-white/10 md:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <motion.div
              key={f.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group bg-brand-black p-10 transition-colors hover:bg-brand-white/[0.03]"
            >
              <div className="mb-12 font-serif text-xs italic text-brand-white/60">{f.n}</div>
              <h3 className="mb-4 font-serif text-2xl">{f.t}</h3>
              <p className="text-sm leading-relaxed text-brand-white/50">{f.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}