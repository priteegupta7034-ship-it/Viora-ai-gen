import { motion } from "framer-motion";
import { Check } from "lucide-react";

const tiers = [
  {
    name: "Studio",
    price: "$199",
    suffix: "/mo",
    desc: "For independent designers and small ateliers.",
    features: ["50 AI renders / mo", "Standard AI models", "Basic tech packs", "Email support"],
    cta: "Join Studio",
    featured: false,
  },
  {
    name: "Atelier",
    price: "$499",
    suffix: "/mo",
    desc: "For growing houses scaling collections.",
    features: [
      "Unlimited AI renders",
      "Custom AI model training",
      "Advanced tech packs",
      "Virtual showroom",
      "Priority support",
    ],
    cta: "Join Atelier",
    featured: true,
  },
  {
    name: "Maison",
    price: "Custom",
    suffix: "",
    desc: "For global brands and enterprise teams.",
    features: ["Full API access", "Dedicated success team", "Custom integrations", "SLA & SSO"],
    cta: "Contact Sales",
    featured: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="px-6 py-28 md:py-40">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <span className="mb-6 block text-[10px] font-medium uppercase tracking-[0.3em] text-brand-black/40">
            Pricing
          </span>
          <h2 className="font-serif text-4xl text-brand-black md:text-6xl">
            Choose your <span className="italic">tier</span>.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm text-brand-black/55">
            Scaling with your creative ambitions. Cancel anytime.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {tiers.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className={
                t.featured
                  ? "rounded-2xl bg-brand-black p-10 text-brand-white shadow-2xl md:scale-[1.04]"
                  : "rounded-2xl border border-brand-black/10 bg-brand-white p-10 text-brand-black transition-shadow hover:shadow-xl"
              }
            >
              <div
                className={`mb-8 text-[10px] font-medium uppercase tracking-[0.25em] ${
                  t.featured ? "text-brand-white/50" : "text-brand-black/40"
                }`}
              >
                {t.name}
              </div>
              <div className="mb-2 font-serif text-5xl">
                {t.price}
                {t.suffix && (
                  <span className={`text-sm font-sans ${t.featured ? "text-brand-white/50" : "text-brand-black/40"}`}>
                    {t.suffix}
                  </span>
                )}
              </div>
              <p className={`mb-8 text-sm ${t.featured ? "text-brand-white/60" : "text-brand-black/55"}`}>
                {t.desc}
              </p>
              <ul className="mb-10 space-y-3 text-sm">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <Check
                      className={`mt-0.5 size-4 shrink-0 ${
                        t.featured ? "text-brand-white" : "text-brand-black"
                      }`}
                    />
                    <span className={t.featured ? "text-brand-white/85" : "text-brand-black/75"}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
              <button
                className={
                  t.featured
                    ? "w-full rounded-full bg-brand-white py-4 text-[11px] font-medium uppercase tracking-[0.25em] text-brand-black transition-transform hover:scale-[1.02]"
                    : "w-full rounded-full border border-brand-black py-4 text-[11px] font-medium uppercase tracking-[0.25em] text-brand-black transition-colors hover:bg-brand-black hover:text-brand-white"
                }
              >
                {t.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}