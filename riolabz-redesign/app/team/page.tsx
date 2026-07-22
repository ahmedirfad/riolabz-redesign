"use client";

import { useState } from "react";
import Link from "next/link";
import ScrollReveal from "@/components/animations/ScrollReveal";

const categories = ["All", "Engineering", "Design", "Operations"];

const members = [
  {
    name: "Vishnuprasad",
    role: "Frontend Developer",
    dept: "Engineering",
    image: "/images/team-vishnuprasad.jpg",
    bio: "Focuses on scalable UI architecture, performance optimisation, and modern frontend frameworks.",
  },
  {
    name: "Niyas",
    role: "Frontend Developer",
    dept: "Engineering",
    image: "/images/team-niyas.jpg",
    bio: "Specialises in responsive interfaces, cross-browser compatibility, and component-driven development.",
  },
  {
    name: "Anfah",
    role: "Backend Developer",
    dept: "Engineering",
    image: "/images/team-anfah.jpg",
    bio: "Handles server-side architecture, API development, and system reliability.",
  },
  {
    name: "Amaljith",
    role: "Backend Developer",
    dept: "Engineering",
    image: "/images/team-amaljith.jpg",
    bio: "Works on database design, backend logic, integrations, and performance stability.",
  },
  {
    name: "Joji",
    role: "UI/UX Designer",
    dept: "Design",
    image: "/images/team-joji.jpg",
    bio: "Designs user experiences that support clarity, usability, and product goals across platforms.",
  },
  {
    name: "Mohamed Suhail",
    role: "App Developer",
    dept: "Engineering",
    image: "/images/team-suhail.jpg",
    bio: "Builds scalable, high-performance mobile apps with clean architecture and reliable integrations.",
  },
  {
    name: "Zurura Thazneem",
    role: "SEO Analyst",
    dept: "Operations",
    image: "/images/team-zurura.jpg",
    bio: "Improves organic visibility through data-driven SEO, intent-focused optimisation, and technical precision.",
  },
  {
    name: "Anjal Nath",
    role: "Administrator",
    dept: "Operations",
    image: "/images/team-anjalnath.jpg",
    bio: "Manages operations, coordination, and internal processes to support smooth delivery.",
  },
  {
    name: "Neethu Kurian",
    role: "Jr. Administrator",
    dept: "Operations",
    image: "/images/team-neethukurian.jpg",
    bio: "Supports documentation, coordination, and day-to-day operational tasks.",
  },
];

export default function TeamPage() {
  const [selectedDept, setSelectedDept] = useState("All");

  const filteredMembers = selectedDept === "All"
    ? members
    : members.filter(m => m.dept === selectedDept);

  return (
    <main className="mx-auto max-w-6xl px-6 py-20 md:px-8">
      {/* Page Header */}
      <section className="mb-14">
        <ScrollReveal>
          <div className="mb-3.5 text-xs font-mono text-indigo tracking-wider uppercase">PEOPLE</div>
          <h1 className="mb-4 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            Meet our experts.
          </h1>
          <p className="max-w-xl text-[16px] text-slate leading-relaxed">
            We are a team of technology and digital experts working in sync to design, architect, and engineer digital business systems.
          </p>
        </ScrollReveal>
      </section>

      {/* Department Filter Tabs */}
      <section className="mb-12">
        <ScrollReveal>
          <div className="flex flex-wrap items-center gap-2 border-b border-line pb-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedDept(cat)}
                className={`rounded-md px-4.5 py-2 text-xs font-mono transition-all duration-300 cursor-pointer ${
                  selectedDept === cat
                    ? "bg-ink text-paper"
                    : "bg-transparent text-slate hover:bg-paper-2 hover:text-ink"
                }`}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* Grid of Team Cards */}
      <section className="mb-24">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredMembers.map((member, idx) => (
            <ScrollReveal key={member.name} delay={idx * 50}>
              <div className="group relative rounded-xl border border-line bg-paper overflow-hidden select-none">
                {/* Photo container */}
                <div className="relative aspect-square overflow-hidden bg-paper-2 border-b border-line">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="absolute inset-0 h-full w-full object-cover grayscale transition-all duration-500 ease-out group-hover:grayscale-0 group-hover:scale-102"
                  />
                  {/* Subtle hover overlay for focus area */}
                  <div className="absolute inset-0 bg-ink/75 opacity-0 group-hover:opacity-100 transition-opacity duration-350 flex items-center justify-center p-6 text-center backdrop-blur-xs">
                    <p className="text-sm text-paper leading-relaxed max-w-[240px] transform translate-y-2 group-hover:translate-y-0 transition-transform duration-350">
                      {member.bio}
                    </p>
                  </div>
                </div>

                {/* Details info */}
                <div className="p-5.5 flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-[15.5px] text-ink group-hover:text-indigo transition-colors duration-300">
                      {member.name}
                    </h3>
                    <p className="text-xs font-mono text-slate-2 mt-0.5 uppercase tracking-wider">
                      {member.role}
                    </p>
                  </div>
                  <span className="text-[10px] font-mono text-slate border border-line bg-paper-2/45 rounded-md px-1.5 py-0.5">
                    {member.dept.toUpperCase()}
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Join the team banner */}
      <section>
        <ScrollReveal>
          <div className="rounded-2xl border border-line bg-paper-2/20 p-8 text-center max-w-2xl mx-auto">
            <h3 className="font-semibold text-lg text-ink mb-2">Want to build with us?</h3>
            <p className="text-sm text-slate mb-6">
              We are always looking for passionate engineers, designers, and marketing strategists to join our offshore team.
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-md bg-ink px-5.5 py-3 text-sm font-medium text-paper transition-all duration-300 hover:scale-[1.03] hover:bg-indigo hover:text-paper active:scale-[0.98] cursor-pointer"
            >
              Check Careers <span className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
}
