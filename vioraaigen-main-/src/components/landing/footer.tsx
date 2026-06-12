export function Footer() {
  return (
    <footer className="border-t border-brand-black/10 bg-brand-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-12 md:flex-row">
          <div className="max-w-sm space-y-6">
            <div className="font-serif text-2xl font-semibold tracking-tight text-brand-black">
              VIORA<span className="italic">.ai</span>
            </div>
            <p className="text-sm text-brand-black/55">
              Defining the future of fashion design through ethical, powerful artificial
              intelligence — built for the world's leading houses.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-10 md:grid-cols-3 md:gap-16">
            {[
              { h: "Product", l: ["Generator", "Try-On", "Tech Packs", "Models"] },
              { h: "Company", l: ["About", "Careers", "Press", "Legal"] },
              { h: "Social", l: ["Instagram", "LinkedIn", "Twitter", "YouTube"] },
            ].map((c) => (
              <div key={c.h} className="space-y-4">
                <h4 className="text-[10px] font-semibold uppercase tracking-[0.25em] text-brand-black">
                  {c.h}
                </h4>
                <ul className="space-y-2 text-sm text-brand-black/55">
                  {c.l.map((i) => (
                    <li key={i}>
                      <a href="#" className="transition-colors hover:text-brand-black">
                        {i}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-20 flex flex-col items-start justify-between gap-3 border-t border-brand-black/10 pt-8 text-[10px] uppercase tracking-[0.25em] text-brand-black/40 sm:flex-row sm:items-center">
          <p>© 2026 VIORA.AI Technology Corp.</p>
          <p>All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}