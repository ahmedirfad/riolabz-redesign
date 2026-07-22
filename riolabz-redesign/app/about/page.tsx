export const metadata = {
  title: "About — Riolabz",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-20 md:px-8">
      <div className="animate-fade-in-up mb-8 text-xs font-medium text-indigo tracking-wider">ABOUT</div>
      <h1 className="animate-fade-in-up delay-75 mb-6 font-display text-4xl font-semibold tracking-tight">
        Who we are.
      </h1>
      <p className="animate-fade-in-up delay-150 text-[16px] leading-relaxed text-slate">
        Riolabz is a technology-driven web design and development company with
        over a decade of experience delivering digital solutions across
        industries — from startups launching their first product to
        enterprises scaling complex platforms. We work with clients across
        Kerala, the UK, and the USA through an offshore delivery model built
        for speed, transparency, and long-term partnership.
      </p>
    </main>
  );
}
