"use client";

import { useState, FormEvent } from "react";
import ScrollReveal from "@/components/animations/ScrollReveal";

export default function CTABand() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  return (
    <section className="py-24 border-t border-line bg-paper-2/10">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-[1fr_1.2fr]">
          {/* Left Column - Copy */}
          <ScrollReveal className="flex flex-col justify-between">
            <div>
              <div className="mb-3.5 text-xs font-mono text-indigo tracking-wider uppercase">COLLABORATION</div>
              <h2 className="mb-4 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
                Let&apos;s work together.
              </h2>
              <p className="text-[15.5px] text-slate leading-relaxed max-w-md">
                Tell us about your project and we&apos;ll design and engineer a custom digital system built for your business.
              </p>

              {/* Collaboration illustration */}
              <div className="my-7 relative aspect-[16/10] w-full max-w-md overflow-hidden rounded-xl border border-line bg-paper shadow-xs">
                <img
                  src="/images/landing-collaboration.png"
                  alt="collaboration diagram"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
            </div>
            
            <div className="mt-8 md:mt-0 pt-6 border-t border-line font-mono text-[11.5px] text-slate-2 flex flex-col gap-2">
              <div>PROJECT BRIEFINGS & INQUIRIES</div>
              <a href="mailto:hello@riolabz.com" className="text-sm font-sans font-medium text-ink hover:text-indigo transition-colors duration-200 w-fit">
                hello@riolabz.com
              </a>
              <div className="mt-4 text-[10.5px]">N 09.9312° KERALA · UK · USA</div>
            </div>
          </ScrollReveal>

          {/* Right Column - Form */}
          <ScrollReveal delay={100}>
            {submitted ? (
              <div className="h-full min-h-[300px] flex flex-col justify-center items-center text-center p-8 bg-paper border border-line rounded-2xl animate-fade-in-up">
                <div className="mb-4 h-12 w-12 rounded-full bg-indigo/10 flex items-center justify-center text-indigo font-semibold text-lg">
                  ✓
                </div>
                <h3 className="font-display text-xl font-semibold text-ink mb-2">Message received.</h3>
                <p className="text-sm text-slate max-w-xs leading-relaxed">
                  Thank you! We will review your project brief and get back to you within one business day.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-xs text-indigo font-semibold hover:text-indigo-dim transition-colors duration-200 cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2 bg-paper p-8 border border-line rounded-2xl shadow-xs">
                <div className="flex flex-col gap-1 sm:col-span-1">
                  <label htmlFor="firstName" className="text-[11px] font-mono text-slate uppercase tracking-wider">
                    First Name
                  </label>
                  <input
                    id="firstName"
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className="rounded-lg border border-line bg-transparent px-4 py-3 text-sm transition-all duration-300 focus:border-indigo focus:ring-1 focus:ring-indigo/25 focus:bg-paper-2/20 outline-none text-ink"
                    placeholder="Enter name"
                  />
                </div>
                <div className="flex flex-col gap-1 sm:col-span-1">
                  <label htmlFor="lastName" className="text-[11px] font-mono text-slate uppercase tracking-wider">
                    Last Name
                  </label>
                  <input
                    id="lastName"
                    type="text"
                    required
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className="rounded-lg border border-line bg-transparent px-4 py-3 text-sm transition-all duration-300 focus:border-indigo focus:ring-1 focus:ring-indigo/25 focus:bg-paper-2/20 outline-none text-ink"
                    placeholder="Enter lastname"
                  />
                </div>
                <div className="flex flex-col gap-1 sm:col-span-2">
                  <label htmlFor="email" className="text-[11px] font-mono text-slate uppercase tracking-wider">
                    Email address
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="rounded-lg border border-line bg-transparent px-4 py-3 text-sm transition-all duration-300 focus:border-indigo focus:ring-1 focus:ring-indigo/25 focus:bg-paper-2/20 outline-none text-ink"
                    placeholder="name@company.com"
                  />
                </div>
                <div className="flex flex-col gap-1 sm:col-span-2">
                  <label htmlFor="phone" className="text-[11px] font-mono text-slate uppercase tracking-wider">
                    Phone number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="rounded-lg border border-line bg-transparent px-4 py-3 text-sm transition-all duration-300 focus:border-indigo focus:ring-1 focus:ring-indigo/25 focus:bg-paper-2/20 outline-none text-ink"
                    placeholder="Enter phone number"
                  />
                </div>
                <div className="flex flex-col gap-1 sm:col-span-2">
                  <label htmlFor="message" className="text-[11px] font-mono text-slate uppercase tracking-wider">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="rounded-lg border border-line bg-transparent px-4 py-3 text-sm transition-all duration-300 focus:border-indigo focus:ring-1 focus:ring-indigo/25 focus:bg-paper-2/20 outline-none text-ink resize-none"
                    placeholder="Tell us about your project brief, timeline, and goals..."
                  />
                </div>
                
                <button
                  type="submit"
                  className="group mt-2 rounded-lg bg-ink px-6 py-3.5 text-sm font-semibold text-paper transition-all duration-300 hover:scale-[1.02] hover:bg-indigo hover:text-paper active:scale-[0.98] shadow-sm sm:col-span-2 cursor-pointer w-full text-center flex items-center justify-center gap-2"
                >
                  Send Briefing
                  <span className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-1">→</span>
                </button>
              </form>
            )}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
