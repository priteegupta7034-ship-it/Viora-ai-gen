import { useState } from "react";
import { Menu, X, Moon, Sun } from "lucide-react";
import { useTheme } from "./theme-provider";

const links = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "AI Models", href: "#ai-models" },
  { label: "Virtual Try-On", href: "#try-on" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-brand-black/10 bg-brand-white/70 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <a href="#home" className="font-serif text-2xl font-semibold tracking-tight text-brand-black">
          VIORA<span className="italic">.ai</span>
        </a>

        <div className="hidden items-center gap-7 text-[11px] font-medium uppercase tracking-[0.2em] text-brand-black lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition-opacity hover:opacity-50">
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            aria-label="Toggle theme"
            onClick={toggle}
            className="grid size-10 place-items-center rounded-full border border-brand-black/10 text-brand-black transition-colors hover:bg-brand-gray"
          >
            {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          <button
            onClick={() => window.dispatchEvent(new Event("viora:create"))}
            className="hidden rounded-full bg-brand-black px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-brand-white transition-transform hover:scale-105 md:inline-block"
          >
            Start Creating
          </button>
          <button
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-full border border-brand-black/10 text-brand-black lg:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-brand-black/10 bg-brand-white/95 backdrop-blur-xl lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col px-6 py-6">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 text-xs font-medium uppercase tracking-[0.2em] text-brand-black"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}