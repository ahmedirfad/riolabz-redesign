import { notFound } from "next/navigation";
import Link from "next/link";
import { services } from "@/content/services";
import ScrollReveal from "@/components/animations/ScrollReveal";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) notFound();

  return (
    <main className="mx-auto max-w-5xl px-6 py-20 md:px-8 font-sans">
      {/* Back to all services */}
      <section className="mb-8">
        <ScrollReveal>
          <Link
            href="/"
            className="group inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-slate hover:text-indigo transition-colors cursor-pointer pb-0.5"
          >
            <span className="inline-block transition-transform duration-300 ease-out group-hover:-translate-x-1">←</span> ALL SERVICES
          </Link>
        </ScrollReveal>
      </section>

      {/* Main Title & Hero description */}
      <section className="mb-12">
        <ScrollReveal>
          <div className="mb-3.5 text-xs font-mono text-indigo tracking-wider uppercase">SERVICE DETAILS</div>
          <h1 className="mb-5 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            {service.title}
          </h1>
          <p className="max-w-3xl text-[16px] text-slate leading-relaxed">
            {service.description}
          </p>
        </ScrollReveal>
      </section>

      {/* Hero Image Banner */}
      <section className="mb-16">
        <ScrollReveal delay={50}>
          <div className="relative aspect-[21/9] w-full overflow-hidden rounded-2xl border border-line bg-paper-2 shadow-xs">
            <img
              src={service.heroImage}
              alt={service.title}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </ScrollReveal>
      </section>

      {/* Subtopics Section */}
      <section className="mb-20">
        <ScrollReveal className="mb-10">
          <h2 className="text-xs font-mono text-indigo uppercase tracking-wider mb-2.5">KEY FOCUS AREAS</h2>
          <h3 className="text-2xl font-semibold text-ink">Solutions & Capabilities</h3>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {service.subtopics.map((sub, idx) => (
            <ScrollReveal key={sub.title} delay={idx * 50}>
              <div className="group flex flex-col h-full bg-paper border border-line rounded-xl overflow-hidden hover:border-indigo/25 transition-all duration-300">
                {/* Visual Image Container */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-paper-2 border-b border-line">
                  <img
                    src={sub.image}
                    alt={sub.title}
                    className="absolute inset-0 h-full w-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-102"
                  />
                </div>
                {/* Text explanation */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-semibold text-sm text-ink mb-2.5 group-hover:text-indigo transition-colors duration-300">
                      {sub.title}
                    </h4>
                    <p className="text-[13px] text-slate leading-relaxed">
                      {sub.desc}
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* CTA Box */}
      <section>
        <ScrollReveal>
          <div className="rounded-2xl border border-line bg-paper-2/20 p-8 text-center max-w-2xl mx-auto">
            <h3 className="font-semibold text-lg text-ink mb-2">Ready to implement this system?</h3>
            <p className="text-sm text-slate mb-6">
              Connect with our offshore developers and consultants to map out your technical scope.
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-md bg-ink px-5.5 py-3.5 text-sm font-medium text-paper transition-all duration-300 hover:scale-[1.03] hover:bg-indigo hover:text-paper active:scale-[0.98] shadow-xs cursor-pointer"
            >
              Start a project <span className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
}
