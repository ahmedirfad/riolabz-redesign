import Link from "next/link";
import { services } from "@/content/services";

export const metadata = {
  title: "Services — Riolabz",
};

export default function ServicesPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-20 md:px-8">
      <div className="mb-13 max-w-xl">
        <div className="animate-fade-in-up mb-3 text-xs font-medium text-indigo tracking-wider">SERVICES</div>
        <h1 className="animate-fade-in-up delay-75 mb-3.5 font-display text-4xl font-semibold tracking-tight">
          What we build.
        </h1>
        <p className="animate-fade-in-up delay-150 text-[15.5px] text-slate leading-relaxed">
          Full-stack digital services for businesses across Kerala, the UK, and the USA.
        </p>
      </div>
      <div className="animate-fade-in-up delay-300 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {services.map((s) => (
          <Link
            key={s.slug}
            href={`/services/${s.slug}`}
            className="group relative block rounded-xl border border-line p-7 transition-all duration-350 ease-out hover:-translate-y-1 hover:border-indigo/35 hover:shadow-[0_12px_36px_rgba(11,15,25,0.04)] bg-paper select-none"
          >
            <h2 className="mb-2 text-lg font-semibold transition-colors duration-300 group-hover:text-indigo">{s.title}</h2>
            <p className="text-[14px] text-slate leading-relaxed transition-colors duration-300 group-hover:text-slate-700 pr-6">{s.summary}</p>
            <span className="absolute bottom-7 right-7 text-sm font-semibold opacity-0 transition-all duration-300 transform translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-indigo">
              →
            </span>
          </Link>
        ))}
      </div>
    </main>
  );
}
