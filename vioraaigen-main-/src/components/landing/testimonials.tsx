import { motion } from "framer-motion";

const quotes = [
  {
    q: "VIORA collapsed our sampling cycle from twelve weeks to nine days. The fit precision is unreal.",
    name: "Léa Marchetti",
    role: "Creative Director, Maison Lior",
  },
  {
    q: "We replaced an entire pre-production studio. The tech packs land in our factory's queue ready to cut.",
    name: "Jonas Bisset",
    role: "Founder, Studio Bisset",
  },
  {
    q: "The AI models feel like our brand. Every campaign is on-identity, on-budget, on-schedule.",
    name: "Amara Vela",
    role: "Head of Campaign, House of Vela",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-brand-gray px-6 py-28 md:py-40">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20 max-w-3xl"
        >
          <span className="mb-6 block text-[10px] font-medium uppercase tracking-[0.3em] text-brand-black/40">
            Testimonials
          </span>
          <h2 className="font-serif text-4xl leading-tight text-brand-black md:text-6xl">
            From the houses <span className="italic">building tomorrow</span>.
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {quotes.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="flex h-full flex-col justify-between rounded-2xl border border-brand-black/10 bg-brand-white/60 p-8 backdrop-blur transition-shadow hover:shadow-xl"
            >
              <blockquote className="font-serif text-2xl leading-snug text-brand-black">
                "{t.q}"
              </blockquote>
              <figcaption className="mt-10 border-t border-brand-black/10 pt-6">
                <div className="text-sm font-medium text-brand-black">{t.name}</div>
                <div className="mt-1 text-xs text-brand-black/50">{t.role}</div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}