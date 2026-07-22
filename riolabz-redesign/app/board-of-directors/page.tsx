import ScrollReveal from "@/components/animations/ScrollReveal";

export const metadata = {
  title: "Board of Directors — Riolabz",
  description:
    "Learn about the board of directors and leadership team guiding Riolabz’s digital strategy, innovation, governance, and long-term business growth.",
};

const leaders = [
  {
    name: "Alias Paul",
    role: "CEO & Co-Founder",
    image: "/images/director-alias.jpg",
    bio: "Alias brings over 20 years of experience in technology leadership and digital transformation. He has successfully led multiple startups and established Riolabz as a leading web development company in South India. His strategic vision and industry expertise have been instrumental in driving innovation and sustainable growth across all business verticals.",
    linkedin: "https://www.linkedin.com/in/alias-paul/",
    expertise: ["Technology Strategy", "Digital Transformation", "Business Development", "Leadership"],
    achievements: [
      "Founded Riolabz in 2012",
      "Led 50+ successful digital transformation projects",
      "Worked with Federal Bank App & Blackberry App",
    ],
  },
  {
    name: "Sharon Mary Thomas",
    role: "Chief Operating Officer",
    image: "/images/director-sharon.jpg",
    bio: "Sharon has extensive experience in financial management and operational excellence. She has transformed Riolabz's financial systems and processes, ensuring sustainable profitability and efficient resource allocation. Her strategic financial planning has enabled significant business expansion and market competitiveness.",
    linkedin: "",
    expertise: ["Operational Efficiency", "Financial Control", "Agile Sprints", "Team Scaling"],
    achievements: [
      "Increased Operational Efficiency by 40%",
      "Established Robust Financial Controls",
      "Built World-class Engineering Team",
    ],
  },
];

const values = [
  { title: "Innovation", desc: "Always adopting next-gen standards, architectural clarity, and scalable platforms." },
  { title: "Integrity", desc: "Transparent, sprint-based delivery reporting with clear stakeholder governance." },
  { title: "Excellence", desc: "Refining every layout, performance variable, and infrastructure optimization." },
  { title: "Client-First", desc: "Long-term partnership mindset built around real metrics, not generic templates." },
];

export default function BoardOfDirectorsPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-20 md:px-8">
      {/* Intro section */}
      <section className="mb-20">
        <ScrollReveal className="mb-8">
          <div className="mb-3.5 text-xs font-mono text-indigo tracking-wider uppercase">LEADERSHIP</div>
          <h1 className="mb-4 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            Board of Directors.
          </h1>
          <p className="max-w-2xl text-[16px] text-slate leading-relaxed">
            Our Board of Directors comprises experienced leaders from diverse industries, bringing together decades of combined expertise in technology, business strategy, and digital innovation.
          </p>
        </ScrollReveal>
      </section>

      {/* Profiles section */}
      <section className="flex flex-col gap-24">
        {leaders.map((leader, index) => {
          const isEven = index % 2 === 0;
          return (
            <ScrollReveal key={leader.name}>
              <div className={`grid grid-cols-1 gap-12 md:grid-cols-[1fr_1.3fr] items-center`}>
                {/* Image block (placed on left for even, on right for odd on desktop) */}
                <div className={`flex justify-center ${isEven ? "md:order-1" : "md:order-2"}`}>
                  <div className="group relative w-full max-w-[340px] aspect-[4/5] rounded-2xl overflow-hidden border border-line bg-paper-2 shadow-xs transition-all duration-500 hover:shadow-md">
                    <img
                      src={leader.image}
                      alt={leader.name}
                      className="absolute inset-0 h-full w-full object-cover grayscale transition-all duration-700 ease-out group-hover:grayscale-0 group-hover:scale-102"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                </div>

                {/* Content details block */}
                <div className={`flex flex-col justify-center ${isEven ? "md:order-2" : "md:order-1"}`}>
                  <div className="flex items-center justify-between border-b border-line pb-4 mb-5">
                    <div>
                      <h3 className="text-2xl font-bold tracking-tight text-ink">{leader.name}</h3>
                      <p className="text-xs font-mono text-indigo tracking-widest uppercase mt-1">{leader.role}</p>
                    </div>
                    {leader.linkedin && (
                      <a
                        href={leader.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="h-8 w-8 rounded-full border border-line flex items-center justify-center text-slate hover:text-indigo hover:border-indigo transition-all duration-300"
                        aria-label={`${leader.name} LinkedIn`}
                      >
                        <span className="font-semibold text-sm">in</span>
                      </a>
                    )}
                  </div>

                  <p className="text-[14.5px] text-slate leading-relaxed mb-6">
                    {leader.bio}
                  </p>

                  {/* Areas of Expertise */}
                  <div className="mb-6">
                    <h4 className="text-[11.5px] font-mono text-slate-2 uppercase tracking-wider mb-2.5">Areas of Expertise</h4>
                    <div className="flex flex-wrap gap-2">
                      {leader.expertise.map((tag) => (
                        <span key={tag} className="rounded-md border border-indigo/25 bg-indigo/5 px-2.5 py-1 text-xs text-indigo font-semibold">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Key Achievements */}
                  <div>
                    <h4 className="text-[11.5px] font-mono text-slate-2 uppercase tracking-wider mb-2.5">Key Achievements</h4>
                    <ul className="flex flex-col gap-2">
                      {leader.achievements.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-[13.5px] text-slate">
                          <span className="text-indigo font-semibold pt-0.5">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </section>

      {/* Values section */}
      <section className="mt-28 border-t border-line pt-16">
        <ScrollReveal className="mb-12">
          <div className="mb-3 text-xs font-mono text-indigo tracking-wider uppercase">OUR PHILOSOPHY</div>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Leadership Values &amp; Philosophy.
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {values.map((v, idx) => (
            <ScrollReveal key={v.title} delay={idx * 50}>
              <div className="h-full rounded-xl border border-line bg-paper p-6 transition-all duration-300 hover:border-indigo/25 hover:shadow-xs">
                <h3 className="font-semibold text-[15.5px] text-ink mb-1.5">{v.title}</h3>
                <p className="text-[13px] text-slate leading-relaxed">{v.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </main>
  );
}
