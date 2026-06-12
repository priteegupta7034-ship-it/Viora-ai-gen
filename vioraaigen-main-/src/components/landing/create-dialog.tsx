import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, Loader2, Download } from "lucide-react";

const SAMPLES = [
  "Avant-garde structural gown in royal blue, architectural shoulder pleats, sculptural origami skirt in silk gazar.",
  "Oversized tailored wool coat, sharp lapels, dropped shoulder, monochrome FW palette.",
  "Liquid silver metallic mini dress, bias-cut, dripping hemline, futuristic editorial mood.",
  "Deconstructed trench coat, raw-edge linen, asymmetric closure, Tokyo street styling.",
  "VogueVision AI couture look — avant-garde futuristic designer outfit, sculpted silhouette, glossy black fabric with iridescent purple accents, metallic hardware, luxury fashion-tech aesthetic, cinematic studio lighting.",
];

export function CreateDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [image, setImage] = useState<string | null>(null);

  async function generate(p: string) {
    setError(null);
    setImage(null);
    setLoading(true);
    try {
      console.log("[create-dialog] generating:", p);
      const res = await fetch("/api/generate-design", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: p }),
      });
      const data = (await res.json()) as { image?: string; error?: string };
      console.log("[create-dialog] response", res.status, { hasImage: !!data.image, error: data.error });
      if (!res.ok || !data.image) throw new Error(data.error || "Generation failed");
      setImage(data.image);
    } catch (e) {
      console.error("[create-dialog] error", e);
      setError(e instanceof Error ? e.message : "Generation failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-end justify-center bg-brand-black/60 p-0 backdrop-blur-md md:items-center md:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-t-3xl border border-brand-black/10 bg-brand-white shadow-2xl md:rounded-3xl"
          >
            <button
              aria-label="Close"
              onClick={onClose}
              className="absolute right-4 top-4 z-10 grid size-9 place-items-center rounded-full border border-brand-black/10 bg-brand-white/80 text-brand-black backdrop-blur transition-colors hover:bg-brand-gray"
            >
              <X className="size-4" />
            </button>

            <div className="p-6 md:p-10">
              <div className="mb-2 flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.3em] text-brand-black/50">
                <Sparkles className="size-3" /> Viora Studio
              </div>
              <h3 className="mb-6 font-serif text-3xl leading-tight text-brand-black md:text-4xl">
                Describe your <span className="italic">vision</span>.
              </h3>

              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="An avant-garde structural gown in royal blue, with architectural shoulder pleats and a sculptural origami skirt…"
                rows={4}
                className="w-full resize-none rounded-2xl border border-brand-black/10 bg-brand-gray/40 p-4 font-sans text-sm text-brand-black placeholder:text-brand-black/40 focus:border-brand-black/30 focus:outline-none"
              />

              <div className="mt-3 flex flex-wrap gap-2">
                {SAMPLES.map((s) => (
                  <button
                    key={s}
                    onClick={() => setPrompt(s)}
                    className="rounded-full border border-brand-black/10 px-3 py-1.5 text-[10px] uppercase tracking-[0.15em] text-brand-black/60 transition-colors hover:bg-brand-gray"
                  >
                    {s.split(",")[0]}
                  </button>
                ))}
              </div>

              <button
                onClick={() => generate(prompt)}
                disabled={loading || prompt.trim().length < 3}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-black px-8 py-4 text-xs font-medium uppercase tracking-[0.25em] text-brand-white transition-transform hover:scale-[1.01] disabled:opacity-40 disabled:hover:scale-100"
              >
                {loading ? (
                  <>
                    <Loader2 className="size-3.5 animate-spin" /> Generating
                  </>
                ) : (
                  <>
                    <Sparkles className="size-3.5" /> Generate Design
                  </>
                )}
              </button>

              {error && (
                <p className="mt-4 text-center text-xs text-red-600">{error}</p>
              )}

              <div className="mt-6">
                {loading && (
                  <div className="aspect-[4/5] w-full animate-pulse rounded-2xl bg-brand-gray" />
                )}
                {image && !loading && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative overflow-hidden rounded-2xl border border-brand-black/10"
                  >
                    <img
                      src={image}
                      alt="Generated fashion design"
                      className="aspect-[4/5] w-full object-cover"
                    />
                    <a
                      href={image}
                      download="viora-design.png"
                      className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-brand-white/90 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-brand-black backdrop-blur transition-transform hover:scale-105"
                    >
                      <Download className="size-3" /> Download
                    </a>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}