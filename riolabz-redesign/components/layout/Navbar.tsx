"use client";

import { useState } from "react";
import Link from "next/link";

const aboutLinks = [
  { href: "/who-we-are", label: "Who we are", desc: "Our history, vision and mission." },
  { href: "/board-of-directors", label: "Board of Directors", desc: "Meet our leadership team." },
  { href: "/team", label: "Team", desc: "Our developers and designers." },
  { href: "/clients", label: "Clients", desc: "Our corporate success partners." },
  { href: "/testimonials", label: "Testimonials", desc: "Client success and reviews." },
];

const serviceLinks = [
  { href: "/services/web-design-and-development", label: "Web design & development" },
  { href: "/services/ecommerce-website-development", label: "Ecommerce development" },
  { href: "/services/mobile-application-development", label: "Mobile application dev" },
  { href: "/services/seo-digital-marketing", label: "SEO & digital marketing" },
  { href: "/services/hosting-and-server-management", label: "Hosting & server management" },
  { href: "/services/video-creation-services", label: "Video creation services" },
  { href: "/services/google-cloud-services", label: "Google Cloud services" },
  { href: "/services/business-email-services", label: "Business email services" },
  { href: "/services/cloud-managed-services", label: "Cloud managed services" },
];

const solutionLinks = [
  { href: "/solutions/offshore-web-development-company", label: "Offshore web dev", desc: "Predictable scaling models." },
  { href: "/solutions/remote-software-development-team", label: "Remote dev teams", desc: "Plug offshore engineers directly." },
  { href: "/solutions/startup-software-development", label: "Startup software dev", desc: "MVP builds & architecture." },
];

const ChevronDown = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    className="h-3.5 w-3.5 opacity-60 transition-transform duration-300 group-hover:rotate-180 group-hover:text-indigo"
  >
    <path
      fillRule="evenodd"
      d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z"
      clipRule="evenodd"
    />
  </svg>
);

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState<string | null>(null);

  const toggleAccordion = (name: string) => {
    setActiveAccordion(activeAccordion === name ? null : name);
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-line bg-paper/85 backdrop-blur-md transition-colors duration-300 font-sans">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-8">
        {/* Brand Logo */}
        <Link href="/" className="group flex items-center transition-opacity duration-200 active:opacity-85 z-50">
          <img
            src="/images/logo.png"
            alt="riolabz logo"
            className="h-[26px] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </Link>

        {/* Desktop Navigation links */}
        <div className="hidden items-center gap-7 text-sm font-display font-medium text-slate md:flex">
          {/* About Dropdown */}
          <div className="relative group py-2">
            <button className="flex items-center gap-1.5 transition-colors duration-300 hover:text-ink cursor-pointer select-none">
              About
              <ChevronDown />
            </button>
            <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[240px] rounded-xl border border-line bg-paper p-3 opacity-0 invisible scale-95 origin-top transition-all duration-300 ease-out group-hover:opacity-100 group-hover:visible group-hover:scale-100 z-50 shadow-lg">
              {aboutLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="block rounded-lg px-3.5 py-2 hover:bg-paper-2 transition-colors text-left"
                >
                  <div className="font-semibold text-ink text-[13.5px]">{l.label}</div>
                  <div className="text-[11.5px] text-slate-2 mt-0.5 leading-relaxed">{l.desc}</div>
                </Link>
              ))}
            </div>
          </div>

          {/* Services Dropdown */}
          <div className="relative group py-2">
            <button className="flex items-center gap-1.5 transition-colors duration-300 hover:text-ink cursor-pointer select-none">
              Services
              <ChevronDown />
            </button>
            <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[520px] rounded-xl border border-line bg-paper p-4.5 opacity-0 invisible scale-95 origin-top transition-all duration-300 ease-out group-hover:opacity-100 group-hover:visible group-hover:scale-100 z-50 shadow-lg grid grid-cols-2 gap-2">
              {serviceLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="block rounded-lg px-3.5 py-2 hover:bg-paper-2 transition-colors text-left"
                >
                  <div className="font-semibold text-ink text-[13.5px]">{l.label}</div>
                </Link>
              ))}
            </div>
          </div>

          {/* Solutions Dropdown */}
          <div className="relative group py-2">
            <button className="flex items-center gap-1.5 transition-colors duration-300 hover:text-ink cursor-pointer select-none">
              Solutions
              <ChevronDown />
            </button>
            <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[280px] rounded-xl border border-line bg-paper p-3 opacity-0 invisible scale-95 origin-top transition-all duration-300 ease-out group-hover:opacity-100 group-hover:visible group-hover:scale-100 z-50 shadow-lg">
              {solutionLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="block rounded-lg px-3.5 py-2 hover:bg-paper-2 transition-colors text-left"
                >
                  <div className="font-semibold text-ink text-[13.5px]">{l.label}</div>
                  <div className="text-[11.5px] text-slate-2 mt-0.5 leading-relaxed">{l.desc}</div>
                </Link>
              ))}
            </div>
          </div>

          <Link href="/portfolio" className="hover-underline-expand transition-colors duration-300 hover:text-ink">
            Portfolios
          </Link>
          <Link href="/blogs" className="hover-underline-expand transition-colors duration-300 hover:text-ink">
            Blog
          </Link>
          <Link href="/career" className="hover-underline-expand transition-colors duration-300 hover:text-ink">
            Careers
          </Link>
        </div>

        {/* Start project CTA & Mobile trigger */}
        <div className="flex items-center gap-4">
          <Link
            href="/contact"
            className="hidden sm:inline-flex rounded-md bg-ink px-4.5 py-2.5 text-sm font-display font-medium text-paper transition-all duration-300 hover:scale-[1.03] hover:bg-indigo hover:text-paper active:scale-[0.98] shadow-xs"
          >
            Contact us
          </Link>

          {/* Hamburger Menu Trigger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex flex-col gap-1.5 justify-center items-center w-8 h-8 rounded-md border border-line bg-paper md:hidden z-50 hover:bg-paper-2 transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            <span className={`h-[1.5px] w-4.5 bg-ink transition-transform duration-300 ${mobileOpen ? "rotate-45 translate-y-[5px]" : ""}`} />
            <span className={`h-[1.5px] w-4.5 bg-ink transition-opacity duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
            <span className={`h-[1.5px] w-4.5 bg-ink transition-transform duration-300 ${mobileOpen ? "-rotate-45 -translate-y-[5px]" : ""}`} />
          </button>
        </div>
      </div>
      {/* Mobile Menu Backdrop */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-ink/20 backdrop-blur-xs transition-opacity duration-300 md:hidden"
        />
      )}

      {/* Slide-in Mobile Drawer */}
      <div className={`fixed inset-y-0 right-0 w-full max-w-[290px] bg-paper/80 backdrop-blur-xl border-l border-line/40 z-50 shadow-2xl transition-transform duration-300 ease-out transform md:hidden flex flex-col p-6 overflow-y-auto ${mobileOpen ? "translate-x-0" : "translate-x-full"}`}>
        
        {/* Drawer Header with Logo & Cute Close Button */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-line/35">
          <img
            src="/images/logo.png"
            alt="riolabz logo"
            className="h-[20px] w-auto object-contain"
          />
          <button
            onClick={() => setMobileOpen(false)}
            className="flex h-7.5 w-7.5 items-center justify-center rounded-full bg-slate-2/10 hover:bg-slate-2/20 text-slate hover:text-ink cursor-pointer transition-all duration-300"
            aria-label="Close menu"
          >
            <svg className="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex flex-col gap-6 text-sm">
          {/* About Section */}
          <div className="flex flex-col gap-1.5 text-left">
            <div className="text-[10px] font-mono font-bold text-slate-2 uppercase tracking-wider mb-1">ABOUT US</div>
            {aboutLinks.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)} className="text-ink hover:text-indigo font-semibold py-0.5 transition-colors">
                {l.label}
              </Link>
            ))}
          </div>

          {/* Services Section */}
          <div className="flex flex-col gap-1.5 text-left">
            <div className="text-[10px] font-mono font-bold text-slate-2 uppercase tracking-wider mb-1">OUR SERVICES</div>
            {serviceLinks.slice(0, 4).map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)} className="text-ink hover:text-indigo font-semibold py-0.5 transition-colors">
                {l.label}
              </Link>
            ))}
            <Link href="/services" onClick={() => setMobileOpen(false)} className="text-indigo hover:underline font-semibold py-0.5 text-xs mt-0.5">
              View all services →
            </Link>
          </div>

          {/* Solutions Section */}
          <div className="flex flex-col gap-1.5 text-left">
            <div className="text-[10px] font-mono font-bold text-slate-2 uppercase tracking-wider mb-1">SOLUTIONS</div>
            {solutionLinks.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)} className="text-ink hover:text-indigo font-semibold py-0.5 transition-colors">
                {l.label}
              </Link>
            ))}
          </div>

          {/* Main Pages */}
          <div className="flex flex-col gap-2 pt-4 border-t border-line/45 text-left">
            <Link href="/portfolio" onClick={() => setMobileOpen(false)} className="text-ink hover:text-indigo font-semibold py-0.5 transition-colors">
              Portfolios
            </Link>
            <Link href="/blogs" onClick={() => setMobileOpen(false)} className="text-ink hover:text-indigo font-semibold py-0.5 transition-colors">
              Blog
            </Link>
            <Link href="/career" onClick={() => setMobileOpen(false)} className="text-ink hover:text-indigo font-semibold py-0.5 transition-colors">
              Careers
            </Link>
          </div>

          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="w-full text-center rounded-md bg-ink px-4 py-3 mt-4 text-sm font-semibold text-paper transition-all duration-200 hover:bg-indigo hover:text-paper shadow-sm"
          >
            Contact us
          </Link>
        </div>
      </div>
    </nav>
  );
}
