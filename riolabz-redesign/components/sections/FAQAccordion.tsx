"use client";

import { useState } from "react";
import ScrollReveal from "@/components/animations/ScrollReveal";

const faqs = [
  {
    question: "What services does Riolabz specialize in?",
    answer: "Riolabz specializes in web design and development, mobile app development, and digital marketing services including SEO, serving businesses across Kerala, the UK, and the USA.",
  },
  {
    question: "Do you work with international clients?",
    answer: "Yes. We work with global clients through offshore and remote delivery models, ensuring clear communication and consistent project execution.",
  },
  {
    question: "Is Riolabz suitable for startups?",
    answer: "Absolutely. We help startups build MVPs, validate ideas, and scale products efficiently through flexible and cost-effective development models.",
  },
  {
    question: "Do you offer post-launch support and maintenance?",
    answer: "Yes. We provide ongoing support, maintenance, performance optimization, and long-term engagement options after project delivery.",
  },
  {
    question: "How is Riolabz different from other development agencies?",
    answer: "We combine strategic planning, UX-focused design, and scalable development with offshore efficiency, acting as a long-term technology partner rather than a short-term vendor.",
  },
];

export default function FAQAccordion() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleIndex = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-24 border-t border-line bg-paper font-sans">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1.3fr] gap-12 lg:gap-20 items-start">
          
          {/* Left Column: Heading Copy and FAQ Illustration */}
          <div className="space-y-8">
            <ScrollReveal>
              <div className="mb-3.5 text-xs font-mono text-indigo tracking-wider uppercase">COMMON QUESTIONS</div>
              <h2 className="mb-4 font-display text-3xl font-semibold sm:text-4xl tracking-tight text-ink leading-tight">
                Frequently Asked Questions
              </h2>
              <p className="text-[15.5px] text-slate leading-relaxed">
                Got questions about our offshore delivery frameworks or technical scope? Review our answers or get in touch.
              </p>
            </ScrollReveal>

            {/* FAQ Blueprint Illustration */}
            <ScrollReveal delay={75}>
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-xl border border-line bg-paper-2 shadow-xs">
                <img
                  src="/images/faq-illustration.png"
                  alt="FAQ blueprint guidelines"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Accordion List */}
          <div className="flex flex-col border-t border-line lg:border-t-0">
            {faqs.map((faq, idx) => {
              const isOpen = activeIndex === idx;
              return (
                <ScrollReveal key={idx} delay={idx * 50}>
                  <div className="border-b border-line">
                    <button
                      onClick={() => toggleIndex(idx)}
                      className="flex w-full items-center justify-between py-6 text-left cursor-pointer group focus:outline-none"
                    >
                      <span className="flex items-start gap-4">
                        <span className="font-mono text-xs text-slate-2 pt-1">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className={`text-[15.5px] sm:text-[16px] font-semibold tracking-tight transition-colors duration-300 ${
                          isOpen ? "text-indigo" : "text-ink group-hover:text-indigo"
                        }`}>
                          {faq.question}
                        </span>
                      </span>
                      <span className="relative flex h-5 w-5 flex-shrink-0 items-center justify-center">
                        <span className={`absolute h-[1.5px] w-3.5 bg-slate group-hover:bg-indigo transition-transform duration-300 ${
                          isOpen ? "rotate-90" : ""
                        }`} />
                        <span className={`absolute h-3.5 w-[1.5px] bg-slate group-hover:bg-indigo transition-all duration-300 ${
                          isOpen ? "scale-0 rotate-90" : "scale-100"
                        }`} />
                      </span>
                    </button>
                    <div
                      className={`transition-all duration-350 ease-in-out overflow-hidden ${
                        isOpen ? "max-h-48 opacity-100 pb-6" : "max-h-0 opacity-0 pointer-events-none"
                      }`}
                    >
                      <p className="text-sm text-slate leading-relaxed pl-9 pr-6">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
