import { motion } from "framer-motion";
import { Play, ArrowRight } from "lucide-react";
import heroImg from "@/assets/hero-editorial.jpg";

export function Hero() {
  return (
    <section id="home" className="relative px-6 pt-40 pb-20">
      <div className="mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-brand-black/10 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.25em] text-brand-black/70"
        >
          <span className="size-1.5 rounded-full bg-brand-black" /> Edition 001 — Now in Beta
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 font-serif text-5xl leading-[0.95] text-balance text-brand-black md:text-7xl lg:text-8xl"
        >
          The AI Fashion Platform
          <br />
          <span className="italic">Designed for Your Brand</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-12 max-w-2xl text-base font-light leading-relaxed text-brand-black/60 md:text-lg"
        >
          From concept to production. Generate high-fidelity AI models, hyper-realistic virtual
          try-ons, and manufacturing-ready tech packs — in seconds, not seasons.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center justify-center gap-4 md:flex-row"
        >
          <button
            onClick={() => window.dispatchEvent(new Event("viora:create"))}
            className="group inline-flex items-center gap-2 rounded-full bg-brand-black px-10 py-5 text-xs font-medium uppercase tracking-[0.25em] text-brand-white transition-transform hover:scale-[1.03]"
          >
            Start Creating
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
          </button>
          <a
            href="#try-on"
            className="inline-flex items-center gap-2 rounded-full border border-brand-black/15 px-10 py-5 text-xs font-medium uppercase tracking-[0.25em] text-brand-black transition-colors hover:bg-brand-gray"
          >
            <Play className="size-3.5" />
            Watch Demo
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto mt-20 max-w-7xl"
      >
        <div className="relative overflow-hidden rounded-2xl outline-1 -outline-offset-1 outline-brand-black/10">
          <img
            src={heroImg}
            alt="AI-generated fashion editorial — minimalist avant-garde coat"
            width={1920}
            height={1024}
            className="aspect-[16/9] w-full object-cover"
          />
          <div className="absolute bottom-6 left-6 rounded-full bg-brand-white/80 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.25em] text-brand-black backdrop-blur">
            Collection Preview · FW26
          </div>
        </div>
      </motion.div>

      <div className="mx-auto mt-16 max-w-5xl">
        <p className="mb-6 text-center text-[10px] font-medium uppercase tracking-[0.3em] text-brand-black/40">
          Trusted by atelier teams at
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4 font-serif text-2xl italic text-brand-black/40">
          <span>Maison Lior</span>
          <span>Atelier Nord</span>
          <span>Studio Bisset</span>
          <span>House of Vela</span>
          <span>KIRIN</span>
        </div>
      </div>
    </section>
  );
}