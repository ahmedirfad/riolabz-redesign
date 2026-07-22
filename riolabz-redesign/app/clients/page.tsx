import Link from "next/link";
import { portfolio } from "@/content/portfolio";

export const metadata = {
  title: "Our Clients — Riolabz",
  description: "A list of global brands and partners who trust Riolabz to architect their digital systems.",
};

export default function ClientsPage() {
  // Extract clients names and details
  const clients = portfolio.map((p) => ({
    name: p.name,
    category: p.category,
    type: p.type,
  }));

  return (
    <main className="mx-auto max-w-4xl px-6 py-20 md:px-8">
      <div className="animate-fade-in-up mb-8 text-xs font-mono text-indigo tracking-wider uppercase">PARTNERS</div>
      <h1 className="animate-fade-in-up delay-75 mb-4 font-display text-4xl font-semibold tracking-tight text-ink">
        Clients we serve.
      </h1>
      <p className="animate-fade-in-up delay-150 mb-13 max-w-2xl text-[16px] text-slate leading-relaxed">
        We serve businesses around the globe, helping them engineer high-performing, scalable sites and platforms. From healthcare organizations to digital auction marketplaces, our clients count on us for stable code and strategy.
      </p>

      {/* Clients Grid */}
      <div className="animate-fade-in-up delay-300 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {clients.map((c, i) => (
          <div key={i} className="group relative flex min-h-[120px] flex-col justify-center bg-paper p-6 transition-all duration-350 hover:bg-paper-2/30 cursor-default select-none">
            <h3 className="font-semibold text-ink text-[15px] group-hover:text-indigo transition-colors duration-300">{c.name}</h3>
            <span className="text-[11.5px] text-slate-2 font-mono mt-1 uppercase">{c.category} · {c.type}</span>
          </div>
        ))}
      </div>

      <div className="animate-fade-in-up delay-450 mt-14 text-center">
        <p className="text-sm text-slate mb-6">
          Ready to join our portfolio of successful digital transformations?
        </p>
        <Link
          href="/contact"
          className="group inline-flex items-center gap-2 rounded-md bg-ink px-5.5 py-3.5 text-sm font-medium text-paper transition-all duration-300 hover:scale-[1.03] hover:bg-indigo hover:text-paper active:scale-[0.98] shadow-xs"
        >
          Start a project <span className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-1">→</span>
        </Link>
      </div>
    </main>
  );
}
