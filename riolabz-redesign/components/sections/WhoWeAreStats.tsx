"use client";

import { useEffect, useState, useRef } from "react";

const stats = [
  { target: 22, suffix: "+", label: "Team Members" },
  { target: 15, suffix: "+", label: "Years Of Experience" },
  { target: 25, suffix: "K", label: "Happy Customers" },
];

const tickerItems = [
  "DEVELOPMENT",
  "MOBILE APPS",
  "CUSTOM SOFTWARE",
  "SEO SERVICES",
  "DIGITAL MARKETING",
  "UI/UX DESIGN",
];

function AnimatedCounter({ target, suffix, duration = 2000 }: { target: number; suffix: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      const easeOutExpo = (x: number): number => {
        return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
      };
      
      setCount(easeOutExpo(progress) * target);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }, [isVisible, target, duration]);

  return (
    <span ref={ref}>
      {Math.floor(count)}
      {suffix}
    </span>
  );
}

export default function WhoWeAreStats() {
  return (
    <div className="w-full mt-14">
      {/* Three Milestones Grid */}
      <div className="grid grid-cols-1 gap-8 border-t border-line pt-10 pb-12 sm:grid-cols-3 text-center sm:text-left">
        {stats.map((s) => (
          <div key={s.label} className="group cursor-default select-none transition-all duration-300">
            <div className="text-xs text-slate-2 font-mono uppercase tracking-wider mb-2">
              {s.label}
            </div>
            <div className="text-5xl font-semibold tracking-tight text-ink group-hover:text-indigo transition-colors duration-300">
              <AnimatedCounter target={s.target} suffix={s.suffix} />
            </div>
          </div>
        ))}
      </div>

      {/* Infinite Horizontal Scrolling Ticker Marquee */}
      <div className="relative w-screen left-1/2 right-1/2 -ml-[50vw] +mr-[50vw] overflow-hidden bg-ink py-4 text-paper border-y border-line-strong select-none">
        <div className="flex w-max animate-marquee whitespace-nowrap">
          {/* Set 1 */}
          <div className="flex items-center gap-12 px-6">
            {tickerItems.map((item, idx) => (
              <span key={idx} className="flex items-center gap-12 font-mono text-[11px] font-bold tracking-widest">
                <span>{item}</span>
                <span className="text-indigo text-sm">✳</span>
              </span>
            ))}
          </div>
          {/* Set 2 (Duplicate for loop) */}
          <div className="flex items-center gap-12 px-6">
            {tickerItems.map((item, idx) => (
              <span key={`dup-${idx}`} className="flex items-center gap-12 font-mono text-[11px] font-bold tracking-widest">
                <span>{item}</span>
                <span className="text-indigo text-sm">✳</span>
              </span>
            ))}
          </div>
          {/* Set 3 (Safety padding) */}
          <div className="flex items-center gap-12 px-6">
            {tickerItems.map((item, idx) => (
              <span key={`dup3-${idx}`} className="flex items-center gap-12 font-mono text-[11px] font-bold tracking-widest">
                <span>{item}</span>
                <span className="text-indigo text-sm">✳</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
