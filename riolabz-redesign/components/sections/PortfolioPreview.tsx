import Link from "next/link";
import { portfolio } from "@/content/portfolio";
import ScrollReveal from "@/components/animations/ScrollReveal";

export default function PortfolioPreview() {
  const items = portfolio.slice(0, 3);

  return (
    <section className="py-22">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <ScrollReveal className="mb-13 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <div className="mb-3 text-xs font-medium text-indigo tracking-wider">
              SELECTED PORTFOLIOS
            </div>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl tracking-tight">
              Recent systems we&apos;ve shipped.
            </h2>
          </div>
          <Link href="/portfolio" className="group inline-flex items-center gap-1 text-sm font-medium text-indigo hover-underline-expand pb-0.5">
            View all portfolios
            <span className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-1">→</span>
          </Link>
        </ScrollReveal>
        
        <div className="grid grid-cols-1 gap-4.5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <ScrollReveal key={item.slug} delay={index * 75}>
              <Link
                href="/portfolio"
                className="group block overflow-hidden rounded-xl border border-line bg-paper transition-all duration-400 ease-out hover:-translate-y-1 hover:border-indigo/35 hover:shadow-[0_12px_36px_rgba(11,15,25,0.04)] select-none"
              >
                <div className="overflow-hidden relative h-48 border-b border-line bg-paper-2">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-600 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div
                      className="absolute inset-0 transition-transform duration-600 ease-out group-hover:scale-105"
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(54,82,255,0.16), rgba(255,176,32,0.12)), repeating-linear-gradient(45deg, rgba(11,15,25,0.035) 0 2px, transparent 2px 14px)",
                      }}
                    />
                  )}
                  <div className="absolute inset-0 flex items-end p-4 z-10">
                    <span className="rounded-md bg-ink px-2 py-1 font-mono text-[10.5px] text-paper transition-transform duration-350 ease-out group-hover:-translate-y-1 shadow-sm">
                      {item.category.toUpperCase()}
                    </span>
                  </div>
                </div>
                <div className="p-4.5 bg-paper">
                  <h3 className="mb-1 text-[15px] font-semibold transition-colors duration-300 group-hover:text-indigo">
                    {item.name}
                  </h3>
                  <p className="text-[13px] text-slate transition-colors duration-300 group-hover:text-slate-700">
                    {item.type}
                  </p>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
