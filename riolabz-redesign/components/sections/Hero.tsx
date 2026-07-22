import Link from "next/link";
import BlueprintWireframe from "@/components/graphics/BlueprintWireframe";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-20 pb-20 md:pt-28 md:pb-24 bg-paper">
      {/* Blueprint grid background */}
      <div
        className="blueprint-bg absolute inset-0 z-0 opacity-70"
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 20%, black 40%, transparent 90%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 20%, black 40%, transparent 90%)",
        }}
      />
      
      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 md:grid-cols-[1.1fr_0.9fr] md:px-8">
        <div className="flex flex-col justify-center">
          {/* Minimal Brand Tag */}
          <div className="animate-fade-in-up mb-4 text-[10.5px] font-mono font-bold text-indigo tracking-widest uppercase">
            RIOLABZ TECHNOLOGIES
          </div>
          
          <h1 className="mb-5 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl text-ink">
            <span className="block overflow-hidden py-1">
              <span className="animate-slide-up block origin-bottom-left">
                We build websites
              </span>
            </span>
            <span className="block overflow-hidden py-1">
              <span className="animate-slide-up delay-150 block text-indigo origin-bottom-left">
                as scalable business systems.
              </span>
            </span>
          </h1>

          <p className="animate-fade-in-up delay-300 mb-8 max-w-md text-[17px] text-slate leading-relaxed">
            Strategy, UX, and modern engineering combined — so your site works
            as hard as your business does, built for long-term growth and speed.
          </p>
          
          <div className="animate-fade-in-up delay-450 flex flex-wrap items-center gap-3.5">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-md bg-ink px-5.5 py-3.5 text-sm font-medium text-paper transition-all duration-300 hover:scale-[1.03] hover:bg-indigo hover:text-paper active:scale-[0.98] shadow-xs cursor-pointer"
            >
              Start a project
              <span className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-1">→</span>
            </Link>
            <Link
              href="/portfolio"
              className="rounded-md border border-line-strong px-5.5 py-3.5 text-sm font-medium transition-all duration-300 hover:scale-[1.03] hover:border-ink hover:bg-ink hover:text-paper active:scale-[0.98] cursor-pointer"
            >
              View our portfolios
            </Link>
          </div>
        </div>
        
        <div className="animate-fade-in-up delay-600">
          <BlueprintWireframe />
        </div>
      </div>
    </section>
  );
}
