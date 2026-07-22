import Link from "next/link";
import { services } from "@/content/services";
import ScrollReveal from "@/components/animations/ScrollReveal";

const iconGlyph: Record<string, string> = {
  diamond: "◇",
  square: "▢",
  hex: "◆",
  triangle: "△",
  circle: "○",
  downTriangle: "▽",
};

export default function ServicesGrid() {
  return (
    <section className="py-22 font-sans bg-paper">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <ScrollReveal className="mb-13 max-w-xl">
          <div className="mb-3 text-xs font-mono text-indigo tracking-wider uppercase">SERVICES</div>
          <h2 className="mb-3.5 font-display text-3xl font-semibold sm:text-4xl tracking-tight text-ink">
            Everything a growing product needs, under one roof.
          </h2>
          <p className="text-[15.5px] text-slate leading-relaxed">
            From first pixel to production infrastructure — we cover the full
            stack so you don&apos;t need five separate vendors.
          </p>
        </ScrollReveal>
        
        {/* Visual Cards Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, index) => (
            <ScrollReveal
              key={s.slug}
              delay={index * 50}
              className="h-full"
            >
              <Link
                href={`/services/${s.slug}`}
                className="group relative flex h-full flex-col justify-between bg-paper border border-line rounded-2xl overflow-hidden transition-all duration-350 ease-out hover:border-indigo/30 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(11,15,25,0.03)] cursor-pointer select-none"
              >
                {/* Visual Header Illustration */}
                <div className="relative aspect-[21/9] w-full overflow-hidden bg-paper-2 border-b border-line">
                  <img
                    src={s.heroImage}
                    alt={s.title}
                    className="absolute inset-0 h-full w-full object-cover grayscale-0 lg:grayscale transition-all duration-500 lg:group-hover:grayscale-0 group-hover:scale-102"
                  />
                  {/* Floating Glyph Icon */}
                  <div className="absolute top-3 left-3 h-8 w-8 flex items-center justify-center rounded-lg border border-line bg-paper/90 backdrop-blur-xs transition-all duration-350 ease-out group-hover:bg-indigo group-hover:border-indigo group-hover:text-paper group-hover:rotate-6 shadow-sm">
                    <span className="font-mono text-xs text-ink group-hover:text-paper">{iconGlyph[s.icon]}</span>
                  </div>
                </div>

                {/* Content description */}
                <div className="p-5.5 flex-1 flex flex-col justify-between relative">
                  <div>
                    <h3 className="mb-2 text-[15.5px] font-semibold text-ink transition-colors duration-300 group-hover:text-indigo">
                      {s.title}
                    </h3>
                    <p className="text-[13px] text-slate leading-relaxed transition-colors duration-300 group-hover:text-slate-700 pr-5">
                      {s.summary}
                    </p>
                  </div>
                  <span className="absolute bottom-5.5 right-5.5 text-sm font-semibold opacity-0 transition-all duration-300 transform translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-indigo">
                    →
                  </span>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
