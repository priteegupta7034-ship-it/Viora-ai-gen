import { createFileRoute } from "@tanstack/react-router";
import { ThemeProvider } from "@/components/landing/theme-provider";
import { Nav } from "@/components/landing/nav";
import { Hero } from "@/components/landing/hero";
import { FeaturesGrid } from "@/components/landing/features-grid";
import { AIModels } from "@/components/landing/ai-models";
import { TryOn } from "@/components/landing/try-on";
import { Generator } from "@/components/landing/generator";
import { TechPack } from "@/components/landing/tech-pack";
import { Testimonials } from "@/components/landing/testimonials";
import { Pricing } from "@/components/landing/pricing";
import { FAQ } from "@/components/landing/faq";
import { Footer } from "@/components/landing/footer";
import { CreateDialog } from "@/components/landing/create-dialog";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VIORA.ai — The AI Fashion Platform Designed for Your Brand" },
      {
        name: "description",
        content:
          "Generate high-fidelity AI fashion models, virtual try-ons, and manufacturer-ready tech packs in seconds. The AI design studio for the world's leading fashion houses.",
      },
      { property: "og:title", content: "VIORA.ai — The AI Fashion Platform" },
      {
        property: "og:description",
        content:
          "AI models, virtual try-on, generative design, and tech pack automation — for the modern atelier.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener("viora:create", handler);
    return () => window.removeEventListener("viora:create", handler);
  }, []);
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-brand-white text-brand-black selection:bg-brand-black selection:text-brand-white">
        <Nav />
        <main>
          <Hero />
          <FeaturesGrid />
          <AIModels />
          <TryOn />
          <Generator />
          <TechPack />
          <Testimonials />
          <Pricing />
          <FAQ />
        </main>
        <Footer />
        <CreateDialog open={open} onClose={() => setOpen(false)} />
      </div>
    </ThemeProvider>
  );
}
