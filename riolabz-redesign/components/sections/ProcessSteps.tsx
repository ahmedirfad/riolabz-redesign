import ScrollReveal from "@/components/animations/ScrollReveal";

const steps = [
  {
    num: "01",
    title: "Discovery & planning",
    body: "We map requirements, users, and constraints before a single line of design or code.",
  },
  {
    num: "02",
    title: "Design & prototype",
    body: "Interfaces built around real content and user journeys, not generic templates.",
  },
  {
    num: "03",
    title: "Development & testing",
    body: "Modular, standards-based code — reviewed, tested, and built to extend.",
  },
  {
    num: "04",
    title: "Launch & support",
    body: "Deployment plus ongoing maintenance, monitoring, and performance tuning.",
  },
];

export default function ProcessSteps() {
  return (
    <section className="py-22 font-sans bg-paper">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1.3fr] gap-12 lg:gap-20 items-start">
          
          {/* Left Column: Heading Copy and Roadmap Diagram */}
          <div className="space-y-8">
            <ScrollReveal>
              <div className="mb-3.5 text-xs font-mono text-indigo tracking-wider uppercase">DEVELOPMENT TIMELINE</div>
              <h2 className="mb-4 font-display text-3xl font-semibold sm:text-4xl tracking-tight text-ink">
                A defined path from idea to launch.
              </h2>
              <p className="text-[15.5px] text-slate leading-relaxed">
                No ambiguity about what happens next — every custom engineering engagement follows the same four structured stages.
              </p>
            </ScrollReveal>

            {/* Launch Roadmap Diagram */}
            <ScrollReveal delay={75}>
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-xl border border-line bg-paper-2 shadow-xs">
                <img
                  src="/images/launch-roadmap.png"
                  alt="idea to launch process timeline"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Step-by-Step interactive process list */}
          <div className="flex flex-col border-t border-line lg:border-t-0">
            {steps.map((step, i) => (
              <ScrollReveal key={step.num} delay={i * 75}>
                <div
                  className={`group relative grid grid-cols-[64px_1fr] gap-6 border-b border-line py-7 px-4 -mx-4 transition-all duration-500 ease-out hover:bg-paper-2/45 hover:scale-[1.005] rounded-xl cursor-default`}
                >
                  <div className="pt-0.5 font-mono text-sm text-slate-2 transition-all duration-300 group-hover:text-indigo group-hover:scale-105 origin-left">
                    {step.num} /
                  </div>
                  <div className="transition-transform duration-300 ease-out group-hover:translate-x-1.5">
                    <h3 className="mb-1.5 text-[18px] font-semibold text-ink transition-colors duration-300 group-hover:text-indigo">
                      {step.title}
                    </h3>
                    <p className="max-w-lg text-[14px] text-slate leading-relaxed transition-colors duration-300 group-hover:text-slate-700">
                      {step.body}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
