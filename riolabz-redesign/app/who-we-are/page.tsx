import Link from "next/link";
import WhoWeAreStats from "@/components/sections/WhoWeAreStats";

export const metadata = {
  title: "Who We Are — Riolabz",
  description:
    "We help businesses turn complex ideas into reliable digital products through experienced web designers, developers, and project strategists.",
};

export default function WhoWeArePage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-20 md:px-8">
      <div className="animate-fade-in-up mb-8 text-xs font-mono text-indigo tracking-wider uppercase">COMPANY</div>
      <h1 className="animate-fade-in-up delay-75 mb-6 font-display text-4xl font-semibold tracking-tight text-ink">
        Who we are.
      </h1>
      <div className="space-y-6 text-[15.5px] leading-relaxed text-slate">
        <p className="animate-fade-in-up delay-150 font-medium text-ink text-lg leading-snug">
          We help businesses turn complex ideas into reliable digital products through experienced web designers, developers, and project strategists.
        </p>
        <p className="animate-fade-in-up delay-300">
          Riolabz is a technology-driven web design and development company with over a decade of experience delivering digital solutions across industries — from startups launching their first product to enterprises scaling complex platforms. We work with clients across Kerala, the UK, and the USA through an offshore delivery model built for speed, transparency, and long-term partnership.
        </p>
        <p className="animate-fade-in-up delay-450">
          Riolabz specializes in web design and development that delivers measurable results. From high-performing websites to scalable digital platforms, we combine strategy, UX, and modern development practices to help businesses grow efficiently and sustainably.
        </p>
      </div>

      <WhoWeAreStats />

      <div className="animate-fade-in-up delay-600 mt-10">
        <Link
          href="/contact"
          className="group inline-flex items-center gap-2 rounded-md bg-ink px-5.5 py-3.5 text-sm font-medium text-paper transition-all duration-300 hover:scale-[1.03] hover:bg-indigo hover:text-paper active:scale-[0.98] shadow-xs"
        >
          Work with us <span className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-1">→</span>
        </Link>
      </div>
    </main>
  );
}
