import Link from "next/link";
import ScrollReveal from "@/components/animations/ScrollReveal";

export const metadata = {
  title: "Testimonials — Riolabz",
  description: "Read reviews and testimonials from the startups and enterprises who build with Riolabz.",
};

const videoReviews = [
  {
    id: "anQAk16gtPE",
    title: "Jewelbae by Ash",
    category: "JEWELLERY E-COMMERCE",
    desc: "How Riolabz built a premium custom online jewelry store with high-fidelity catalog pages, responsive checkouts, and custom animations.",
    client: "Ash, Founder — Jewelbae by Ash",
  },
  {
    id: "qIaj5zkDW04",
    title: "Oneira Designs",
    category: "FASHION DESIGN PLATFORM",
    desc: "How Riolabz engineered a beautiful design portfolio and brand website showcasing custom fashion collections, layouts, and fluid user interactions.",
    client: "Founder — Oneira Designs",
  },
  {
    id: "ljiTD2Xo6Tk",
    title: "Amminiamma",
    category: "HAIR OIL E-COMMERCE",
    desc: "How Riolabz built a custom online store for traditional hair oil products, optimizing shopping flows, client reviews, and direct ordering systems.",
    client: "Founder — Amminiamma",
  },
  {
    id: "F_MY2_h-0IY",
    title: "Seraph Collections",
    category: "APPAREL & DESIGN SYSTEM",
    desc: "How Riolabz built a custom high-performance digital storefront and brand platform, optimizing inventory sync and checkout flows.",
    client: "Founder — Seraph Collections",
  },
  {
    id: "jwvUb0Dsvx8",
    title: "Knoti",
    category: "BOUTIQUE E-COMMERCE",
    desc: "How Riolabz engineered a premium mobile-responsive e-commerce platform and lifestyle collection, integrating secure payment streams.",
    client: "Founder — Knoti",
  },
];

const writtenReviews = [
  {
    quote: "Riolabz transformed our hospital web presence completely. Their developers delivered a custom dynamic portal on-time, helping us manage patient bookings and digital services with zero downtime.",
    author: "Director of Operations",
    company: "Sabine Hospital",
  },
  {
    quote: "The offshore dev team from Riolabz integrated seamlessly into our product design workflows. They are fast, cost-effective, and highly communicative. Highly recommended.",
    author: "Co-Founder & CTO",
    company: "AutoSmart Mobile",
  },
  {
    quote: "We partnered with Riolabz for our custom auction engine platform. The system is extremely scalable, handling hundreds of live bids and parallel user sessions without high latency.",
    author: "Product Lead",
    company: "Vehiclemall",
  },
  {
    quote: "Our new medical research site performs flawlessly. The search architecture and fast static loading have increased doctor registrations by over 50% in the last quarter.",
    author: "Head of Marketing",
    company: "Smita Memorial Hospital",
  },
];

export default function TestimonialsPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-20 md:px-8">
      {/* Header */}
      <section className="mb-14">
        <ScrollReveal>
          <div className="mb-3.5 text-xs font-mono text-indigo tracking-wider uppercase">REVIEWS</div>
          <h1 className="mb-4 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            Client testimonials.
          </h1>
          <p className="max-w-2xl text-[16px] text-slate leading-relaxed">
            Don&apos;t just take our word for it. Read and watch what leading managers, startup founders, and technical leads have to say about working with our team.
          </p>
        </ScrollReveal>
      </section>

      {/* Video Success Stories Grid */}
      <section className="mb-20">
        <ScrollReveal className="mb-8">
          <h2 className="text-xs font-mono text-indigo uppercase tracking-wider mb-2">FEATURED SUCCESS STORIES</h2>
          <h3 className="text-xl font-semibold text-ink">Watch our clients&apos; reviews</h3>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6.5">
          {videoReviews.map((video, idx) => (
            <ScrollReveal key={video.id} delay={idx * 50}>
              <div className="flex flex-col h-full bg-paper border border-line rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300">
                {/* 16:9 Iframe */}
                <div className="relative aspect-video w-full overflow-hidden bg-ink border-b border-line">
                  <iframe
                    className="absolute inset-0 h-full w-full"
                    src={`https://www.youtube.com/embed/${video.id}`}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                {/* Description details */}
                <div className="p-5.5 flex flex-col justify-between flex-1">
                  <div>
                    <span className="rounded-md bg-indigo/10 text-indigo font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 w-fit block mb-3">
                      {video.category}
                    </span>
                    <h4 className="text-sm font-bold text-ink mb-2">{video.title}</h4>
                    <p className="text-[13px] text-slate leading-relaxed mb-5">
                      &ldquo;{video.desc}&rdquo;
                    </p>
                  </div>
                  <div className="text-[10.5px] font-mono text-slate-2 pt-3 border-t border-line">
                    {video.client}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Written Reviews Header */}
      <section className="mb-10 border-t border-line pt-14">
        <ScrollReveal>
          <h3 className="text-xs font-mono text-indigo uppercase tracking-wider mb-2">WRITTEN REVIEWS</h3>
          <h4 className="text-xl font-semibold text-ink">More from our partners</h4>
        </ScrollReveal>
      </section>

      {/* Written Reviews List */}
      <section className="mb-20">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {writtenReviews.map((r, i) => (
            <ScrollReveal key={i} delay={i * 50}>
              <div className="group relative h-full flex flex-col justify-between rounded-xl border border-line bg-paper p-7 transition-all duration-350 hover:border-indigo/35 hover:shadow-[0_12px_32px_rgba(11,15,25,0.03)] text-left">
                <blockquote className="text-[14px] italic text-slate-700 leading-relaxed mb-6">
                  &ldquo;{r.quote}&rdquo;
                </blockquote>
                <div className="text-xs font-mono">
                  <strong className="text-ink">{r.author}</strong>
                  <span className="text-slate-2"> — {r.company}</span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Conversion Banner */}
      <section>
        <ScrollReveal>
          <div className="mt-14 text-center">
            <div className="font-display text-4xl font-semibold text-indigo">99.9%</div>
            <p className="text-xs font-mono text-slate-2 mt-1 mb-8 uppercase">CLIENT SATISFACTION RATE</p>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-md bg-ink px-5.5 py-3.5 text-sm font-medium text-paper transition-all duration-300 hover:scale-[1.03] hover:bg-indigo hover:text-paper active:scale-[0.98] shadow-xs cursor-pointer"
            >
              Partner with us <span className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
}
