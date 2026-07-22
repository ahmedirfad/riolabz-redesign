"use client";

import { useState, FormEvent } from "react";
import ScrollReveal from "@/components/animations/ScrollReveal";

const jobs = [
  {
    title: "Senior React / Next.js Developer",
    dept: "Engineering",
    location: "Remote / Cochin, India",
    type: "Full-Time",
    experience: "3 - 5 Years",
    requirements: [
      "Expert understanding of React 19, Next.js App Router, and TypeScript.",
      "Experience optimizing Core Web Vitals, page speeds, and bundle sizing.",
      "Strong command of CSS/Tailwind, animations, and cross-device responsive design.",
      "Familiarity with Git branching, pull reviews, and CI/CD pipelines.",
    ],
  },
  {
    title: "UI / UX Product Designer",
    dept: "Design",
    location: "Remote / Cochin, India",
    type: "Full-Time",
    experience: "2 - 4 Years",
    requirements: [
      "Strong portfolio demonstrating digital product design, web layouts, and interactive wireframes.",
      "Expert knowledge of Figma, component libraries, and visual design systems.",
      "Focus on conversion logic, client accessibility (WCAG), and responsive grid layouts.",
      "Ability to collaborate directly with front-end engineers during handover.",
    ],
  },
  {
    title: "Node.js / GCP backend Engineer",
    dept: "Engineering",
    location: "Remote / Cochin, India",
    type: "Full-Time",
    experience: "3 - 5 Years",
    requirements: [
      "Writing clean, modular API codebases in Node.js, Express, and TypeScript.",
      "Deploying scalable applications on Google Cloud Platform (GCP) or AWS.",
      "Strong understanding of relational databases (PostgreSQL) and caching layers (Redis).",
      "Familiarity with Kubernetes container management and Docker configuration.",
    ],
  },
];

export default function CareerPage() {
  const [submitted, setSubmitted] = useState(false);
  const [fileName, setFileName] = useState("");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    position: "Senior React / Next.js Developer",
    experience: "",
    notes: "",
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFileName(e.target.files[0].name);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFileName("");
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      position: "Senior React / Next.js Developer",
      experience: "",
      notes: "",
    });
  };

  return (
    <main className="mx-auto max-w-6xl px-6 py-20 md:px-8 font-sans">
      {/* Header */}
      <section className="mb-14">
        <ScrollReveal>
          <div className="mb-3.5 text-xs font-mono text-indigo tracking-wider uppercase">WE ARE HIRING</div>
          <h1 className="mb-4 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            Build the future of web systems.
          </h1>
          <p className="max-w-2xl text-[16px] text-slate leading-relaxed">
            Join our offshore engineering teams in Kerala, UK, and USA. We create high-performing ecommerce portals, custom software, and responsive web platforms.
          </p>
        </ScrollReveal>
      </section>

      {/* Split Grid */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_1fr] items-start">
        
        {/* Left Column: Job Openings */}
        <section className="space-y-6">
          <ScrollReveal>
            <h2 className="text-xs font-mono text-indigo uppercase tracking-wider mb-6">CURRENT OPENINGS</h2>
          </ScrollReveal>

          {jobs.map((job, idx) => (
            <ScrollReveal key={job.title} delay={idx * 50}>
              <div className="p-6 rounded-xl border border-line bg-paper-2/10 hover:border-indigo/25 transition-all duration-300">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div>
                    <span className="text-[10px] font-mono text-indigo uppercase tracking-wider bg-indigo/5 border border-indigo/15 px-2 py-0.5 rounded-md">
                      {job.dept}
                    </span>
                    <h3 className="font-semibold text-ink text-lg mt-2">{job.title}</h3>
                  </div>
                  <div className="text-right text-xs text-slate font-mono">
                    <div>{job.location}</div>
                    <div className="mt-1 text-slate-2">{job.type} · Exp: {job.experience}</div>
                  </div>
                </div>

                <div className="border-t border-line/50 pt-4">
                  <h4 className="text-[11px] font-mono text-slate-2 uppercase tracking-wider mb-2">Requirements</h4>
                  <ul className="space-y-1.5">
                    {job.requirements.map((req, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-2.5 text-[13px] text-slate leading-relaxed">
                        <span className="text-indigo font-semibold pt-0.5">•</span>
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </section>

        {/* Right Column: Submit Resume Form */}
        <section className="sticky top-24">
          <ScrollReveal delay={100}>
            {submitted ? (
              <div className="min-h-[400px] flex flex-col justify-center items-center text-center p-8 bg-paper border border-line rounded-2xl animate-fade-in-up">
                <div className="mb-4 h-12 w-12 rounded-full bg-indigo/10 flex items-center justify-center text-indigo font-semibold text-lg">
                  ✓
                </div>
                <h3 className="font-display text-xl font-semibold text-ink mb-2">Application Submitted.</h3>
                <p className="text-sm text-slate max-w-xs leading-relaxed">
                  Thank you for applying! Our engineering managers will review your profile and contact you within three business days.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-xs text-indigo font-semibold hover:text-indigo-dim transition-colors duration-200 cursor-pointer"
                >
                  Apply for another position
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4.5 bg-paper p-8 border border-line rounded-2xl shadow-xs">
                <div>
                  <h3 className="text-base font-semibold text-ink mb-1">Submit Your Application</h3>
                  <p className="text-xs text-slate">Complete the fields below and attach your CV.</p>
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="fullName" className="text-[10px] font-mono text-slate-2 uppercase tracking-wider">
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="rounded-lg border border-line bg-transparent px-4 py-2.5 text-sm transition-all duration-300 focus:border-indigo focus:ring-1 focus:ring-indigo/25 outline-none text-ink"
                    placeholder="Enter name"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="email" className="text-[10px] font-mono text-slate-2 uppercase tracking-wider">
                    Email address
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="rounded-lg border border-line bg-transparent px-4 py-2.5 text-sm transition-all duration-300 focus:border-indigo focus:ring-1 focus:ring-indigo/25 outline-none text-ink"
                    placeholder="name@company.com"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="phone" className="text-[10px] font-mono text-slate-2 uppercase tracking-wider">
                    Phone number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="rounded-lg border border-line bg-transparent px-4 py-2.5 text-sm transition-all duration-300 focus:border-indigo focus:ring-1 focus:ring-indigo/25 outline-none text-ink"
                    placeholder="Enter phone"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="position" className="text-[10px] font-mono text-slate-2 uppercase tracking-wider">
                    Position Applied For
                  </label>
                  <select
                    id="position"
                    value={formData.position}
                    onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                    className="rounded-lg border border-line bg-paper px-4 py-2.5 text-sm transition-all duration-300 focus:border-indigo focus:ring-1 focus:ring-indigo/25 outline-none text-ink cursor-pointer"
                  >
                    {jobs.map((job) => (
                      <option key={job.title} value={job.title}>
                        {job.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="experience" className="text-[10px] font-mono text-slate-2 uppercase tracking-wider">
                    Relevant Experience
                  </label>
                  <input
                    id="experience"
                    type="text"
                    required
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    className="rounded-lg border border-line bg-transparent px-4 py-2.5 text-sm transition-all duration-300 focus:border-indigo focus:ring-1 focus:ring-indigo/25 outline-none text-ink"
                    placeholder="e.g. 3.5 Years"
                  />
                </div>

                {/* Upload Resume */}
                <div className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-mono text-slate-2 uppercase tracking-wider">Upload Resume (PDF/Word)</span>
                  <label className="flex flex-col items-center justify-center border border-dashed border-line rounded-lg p-4 cursor-pointer hover:border-indigo/55 transition-colors bg-paper-2/10">
                    <input
                      type="file"
                      required
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <svg className="h-6 w-6 text-slate-2 mb-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                    </svg>
                    <span className="text-xs text-ink font-semibold">
                      {fileName ? fileName : "Choose Document"}
                    </span>
                    <span className="text-[10px] text-slate-2 mt-1">Max file size 5MB</span>
                  </label>
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="notes" className="text-[10px] font-mono text-slate-2 uppercase tracking-wider">
                    Additional Notes
                  </label>
                  <textarea
                    id="notes"
                    rows={3}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="rounded-lg border border-line bg-transparent px-4 py-2.5 text-sm transition-all duration-300 focus:border-indigo focus:ring-1 focus:ring-indigo/25 outline-none text-ink resize-none"
                    placeholder="Add cover letter context..."
                  />
                </div>

                <button
                  type="submit"
                  className="group mt-1 rounded-lg bg-ink px-6 py-3 text-sm font-semibold text-paper transition-all duration-300 hover:scale-[1.02] hover:bg-indigo hover:text-paper active:scale-[0.98] shadow-sm cursor-pointer w-full text-center flex items-center justify-center gap-2"
                >
                  Submit Application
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
