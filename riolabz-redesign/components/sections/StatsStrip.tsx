"use client";

import { useEffect, useState, useRef } from "react";

const stats = [
  { target: 12, suffix: "+", label: "YEARS ACTIVE" },
  { target: 500, suffix: "+", label: "PROJECTS SHIPPED" },
  { target: 300, suffix: "+", label: "CLIENTS SERVED" },
  { target: 99.9, suffix: "%", label: "SATISFACTION RATE" },
];

function AnimatedCounter({ target, suffix, duration = 1500 }: { target: number; suffix: string; duration?: number }) {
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
      
      // Easing function for a premium feel (easeOutExpo)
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

  const isDecimal = target % 1 !== 0;
  const displayVal = isDecimal ? count.toFixed(1) : Math.floor(count);

  return (
    <span ref={ref}>
      {displayVal}
      {suffix}
    </span>
  );
}

export default function StatsStrip() {
  return (
    <div className="border-y border-line py-7 bg-paper-2/20">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-6 text-center font-mono sm:grid-cols-4 md:px-8">
        {stats.map((s) => (
          <div key={s.label} className="group cursor-default select-none transition-all duration-300">
            <div className="text-2xl font-semibold transition-all duration-300 group-hover:scale-110 group-hover:text-indigo inline-block origin-center">
              <AnimatedCounter target={s.target} suffix={s.suffix} />
            </div>
            <div className="mt-1 text-[11.5px] text-slate transition-colors duration-300 group-hover:text-ink">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
