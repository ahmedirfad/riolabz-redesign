"use client";

import { useState, FormEvent } from "react";
import ScrollReveal from "@/components/animations/ScrollReveal";

const offices = [
  {
    country: "Kerala, India",
    address: "Second Floor Malikayal Towers, N.H. Bypass, AKG Vayanashala Rd, Chakkaraparambu, Ernakulam District, Vennala",
    phones: ["+91 70344 48855", "+91 97467 54664"],
  },
  {
    country: "Walnut, USA",
    address: "340 S LEMON AVE #7160 WALNUT, CA 91789 UNITED STATES",
    phones: ["+1 925 239 1299"],
  },
  {
    country: "Manchester, UK",
    address: "P.O.Box 316 Ashton-Under-Lyne Manchester UK- OL6 0GR",
    phones: ["+44 7475 939216"],
  },
];

export default function ContactPage() {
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
    <main className="mx-auto max-w-6xl px-6 py-20 md:px-8 font-sans">
      {/* Page Header */}
      <section className="mb-14">
        <ScrollReveal>
          <div className="mb-3.5 text-xs font-mono text-indigo tracking-wider uppercase">GET IN TOUCH</div>
          <h1 className="mb-4 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            Let&apos;s build something together.
          </h1>
          <p className="max-w-2xl text-[16px] text-slate leading-relaxed">
            Have a project brief, timeline, or engineering question? Contact our local offices or send us a message using the form.
          </p>
        </ScrollReveal>
      </section>

      {/* Split Layout */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.2fr] items-start">
        
        {/* Left Side: Office Contacts */}
        <section className="space-y-8.5">
          <ScrollReveal>
            <div className="border-b border-line pb-6">
              <h2 className="text-[11px] font-mono text-indigo uppercase tracking-wider mb-2">EMAIL CONTACT</h2>
              <a
                href="mailto:hello@riolabz.com"
                className="text-lg font-semibold text-ink hover:text-indigo transition-colors duration-200"
              >
                hello@riolabz.com
              </a>
            </div>
          </ScrollReveal>

          <div className="space-y-6">
            {offices.map((office, idx) => (
              <ScrollReveal key={office.country} delay={idx * 50}>
                <div className="p-5.5 rounded-xl border border-line bg-paper-2/15 flex flex-col hover:border-indigo/25 transition-all duration-350">
                  <h3 className="text-xs font-mono font-semibold text-indigo tracking-wider uppercase mb-2">
                    {office.country}
                  </h3>
                  <p className="text-[13px] text-slate leading-relaxed mb-4">
                    {office.address}
                  </p>
                  <div className="flex flex-wrap gap-x-3 gap-y-1 pt-3.5 border-t border-line/50 mt-auto">
                    {office.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/\s+/g, "")}`}
                        className="text-[11.5px] font-mono text-ink hover:text-indigo transition-colors duration-200"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Right Side: Interactive Form */}
        <section>
          <ScrollReveal delay={100}>
            {submitted ? (
              <div className="min-h-[360px] flex flex-col justify-center items-center text-center p-8 bg-paper border border-line rounded-2xl animate-fade-in-up">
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
              <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4.5 sm:grid-cols-2 bg-paper p-8 border border-line rounded-2xl shadow-xs">
                <div className="flex flex-col gap-1 sm:col-span-1">
                  <label htmlFor="firstName" className="text-[10px] font-mono text-slate-2 uppercase tracking-wider">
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
                  <label htmlFor="lastName" className="text-[10px] font-mono text-slate-2 uppercase tracking-wider">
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
                  <label htmlFor="email" className="text-[10px] font-mono text-slate-2 uppercase tracking-wider">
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
                  <label htmlFor="phone" className="text-[10px] font-mono text-slate-2 uppercase tracking-wider">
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
                  <label htmlFor="message" className="text-[10px] font-mono text-slate-2 uppercase tracking-wider">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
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
        </section>

      </div>
    </main>
  );
}
