import { motion } from "framer-motion";
import tryon from "@/assets/tryon-interface.jpg";

export function TryOn() {
  return (
    <section id="try-on" className="bg-brand-gray px-6 py-28 md:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col-reverse items-center gap-16 md:flex-row">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2"
          >
            <div className="relative overflow-hidden rounded-2xl bg-brand-white outline-1 -outline-offset-1 outline-brand-black/10">
              <img
                src={tryon}
                alt="Virtual try-on interface showing digital mannequin"
                loading="lazy"
                width={1200}
                height={900}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="w-full space-y-8 md:w-1/2"
          >
            <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-brand-black/40">
              ( 02 ) Virtual Try-On
            </span>
            <h2 className="font-serif text-4xl leading-tight text-brand-black md:text-6xl">
              Drape, fit, <span className="italic">finalize</span>.
            </h2>
            <p className="text-base font-light leading-relaxed text-brand-black/60 md:text-lg">
              Simulate fabric drape, weight, and motion on any body type before a single sample is
              cut. Cut sampling cycles by 80% and give your customers a precision-fit experience at
              checkout.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div>
                <div className="font-serif text-4xl text-brand-black">99.4%</div>
                <div className="mt-2 text-[10px] uppercase tracking-[0.25em] text-brand-black/50">
                  Fit accuracy
                </div>
              </div>
              <div>
                <div className="font-serif text-4xl text-brand-black">3.2s</div>
                <div className="mt-2 text-[10px] uppercase tracking-[0.25em] text-brand-black/50">
                  Avg render time
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}