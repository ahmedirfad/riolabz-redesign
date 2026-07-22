"use client";

import { useState } from "react";
import Link from "next/link";
import ScrollReveal from "@/components/animations/ScrollReveal";

const categories = ["All", "Engineering", "Web Design", "Marketing", "Strategy"];

const blogPosts = [
  {
    slug: "offshore-development-startup-mvp",
    title: "How Offshore Development Teams Accelerate Startup MVPs",
    category: "Strategy",
    date: "July 12, 2026",
    readTime: "5 min read",
    snippet: "Discover how plug-and-play offshore development sprints allow early-stage startups to build high-performing MVPs with reduced overhead and high engineering standards.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    featured: true,
  },
  {
    slug: "nextjs-framework-enterprise-scale",
    title: "Why Next.js is Our Core Framework for Enterprise Scale",
    category: "Engineering",
    date: "June 28, 2026",
    readTime: "8 min read",
    snippet: "An in-depth look at how server-side rendering (SSR), static generation (SSG), and static optimization boost organic search ranking and load speeds.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    featured: false,
  },
  {
    slug: "ux-principles-high-converting-landing-pages",
    title: "Design Principles for High-Converting Landing Pages",
    category: "Web Design",
    date: "June 15, 2026",
    readTime: "6 min read",
    snippet: "Key micro-interaction guidelines, font hierarchies, and visual layout frameworks that turn casual website visits into structured sales briefings.",
    image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=800&q=80",
    featured: false,
  },
  {
    slug: "google-core-web-vitals-optimization",
    title: "Navigating Google's Core Web Vitals in 2026",
    category: "Marketing",
    date: "May 30, 2026",
    readTime: "7 min read",
    snippet: "A practical guide to optimizing Largest Contentful Paint (LCP) and Cumulative Layout Shift (CLS) on modern TypeScript web applications.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    featured: false,
  },
  {
    slug: "serverless-hosting-managed-networks",
    title: "Serverless Architecture vs. Managed Dedicated Hosting",
    category: "Engineering",
    date: "May 14, 2026",
    readTime: "9 min read",
    snippet: "Evaluating hosting structures for custom enterprise networks, security compliance guidelines, and system maintenance overhead comparisons.",
    image: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=800&q=80",
    featured: false,
  },
];

export default function BlogsPage() {
  const [selectedCat, setSelectedCat] = useState("All");

  const filteredPosts = selectedCat === "All"
    ? blogPosts
    : blogPosts.filter(post => post.category === selectedCat);

  // Separate featured post if it matches filter, otherwise pick the first matched
  const featuredPost = filteredPosts.find(p => p.featured) || filteredPosts[0];
  const gridPosts = filteredPosts.filter(p => p.slug !== featuredPost?.slug);

  return (
    <main className="mx-auto max-w-6xl px-6 py-20 md:px-8 font-sans">
      {/* Header */}
      <section className="mb-14">
        <ScrollReveal>
          <div className="mb-3.5 text-xs font-mono text-indigo tracking-wider uppercase">INSIGHTS</div>
          <h1 className="mb-4 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            Our latest blogs.
          </h1>
          <p className="max-w-xl text-[16px] text-slate leading-relaxed">
            Thought leadership, engineering benchmarks, and digital design guides compiled directly by our global offshore team.
          </p>
        </ScrollReveal>
      </section>

      {/* Category filters */}
      <section className="mb-12">
        <ScrollReveal>
          <div className="flex flex-wrap items-center gap-2 border-b border-line pb-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`rounded-md px-4.5 py-2 text-xs font-mono transition-all duration-300 cursor-pointer ${
                  selectedCat === cat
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

      {/* Featured Post Card */}
      {featuredPost && (
        <section className="mb-16">
          <ScrollReveal>
            <div className="group relative grid grid-cols-1 gap-8 rounded-2xl border border-line bg-paper overflow-hidden p-6 md:grid-cols-2 lg:p-8 hover:border-indigo/25 transition-all duration-350">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-paper-2 border border-line">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="absolute inset-0 h-full w-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-102"
                />
              </div>
              <div className="flex flex-col justify-between py-2">
                <div>
                  <div className="flex items-center gap-3 text-xs font-mono text-slate mb-4">
                    <span className="rounded-md bg-indigo/10 text-indigo px-2.5 py-0.5 uppercase">
                      FEATURED · {featuredPost.category}
                    </span>
                    <span>{featuredPost.date}</span>
                    <span>·</span>
                    <span>{featuredPost.readTime}</span>
                  </div>
                  <h2 className="font-display text-2xl font-semibold tracking-tight text-ink mb-4 group-hover:text-indigo transition-colors duration-300">
                    {featuredPost.title}
                  </h2>
                  <p className="text-sm text-slate leading-relaxed mb-6">
                    {featuredPost.snippet}
                  </p>
                </div>
                <Link
                  href={`/blogs/${featuredPost.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-indigo hover:text-indigo-dim w-fit cursor-pointer"
                >
                  READ ARTICLE <span>→</span>
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </section>
      )}

      {/* Grid of Other Posts */}
      <section className="mb-24">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {gridPosts.map((post, idx) => (
            <ScrollReveal key={post.slug} delay={idx * 50}>
              <div className="group flex flex-col h-full bg-paper border border-line rounded-2xl overflow-hidden hover:border-indigo/25 transition-all duration-300">
                <div className="relative aspect-video w-full overflow-hidden bg-paper-2 border-b border-line">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="absolute inset-0 h-full w-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-102"
                  />
                </div>
                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex items-center gap-3.5 text-[10px] font-mono text-slate-2 mb-3">
                      <span className="text-indigo uppercase font-semibold">
                        {post.category}
                      </span>
                      <span>{post.date}</span>
                    </div>
                    <h3 className="text-[15px] font-bold text-ink mb-3 group-hover:text-indigo transition-colors duration-300 leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-[13px] text-slate leading-relaxed mb-6">
                      {post.snippet}
                    </p>
                  </div>
                  <Link
                    href={`/blogs/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-indigo hover:text-indigo-dim w-fit cursor-pointer"
                  >
                    READ ARTICLE <span>→</span>
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
        {filteredPosts.length === 0 && (
          <div className="text-center py-20 border border-line rounded-2xl bg-paper text-slate">
            No blog posts found in this category.
          </div>
        )}
      </section>

      {/* Newsletter signup */}
      <section>
        <ScrollReveal>
          <div className="rounded-2xl border border-line bg-paper-2/20 p-8 text-center max-w-2xl mx-auto">
            <h3 className="font-semibold text-lg text-ink mb-2">Subscribe to our newsletter</h3>
            <p className="text-sm text-slate mb-6">
              Get our monthly digest on offshore software architecture, design principles, and scaling strategies.
            </p>
            <form onSubmit={(e) => { e.preventDefault(); alert("Subscribed!"); }} className="flex flex-col sm:flex-row gap-2.5 max-w-md mx-auto">
              <input
                type="email"
                required
                placeholder="Enter email address"
                className="flex-1 rounded-md border border-line bg-paper px-4 py-3 text-sm transition-all focus:border-indigo outline-none text-ink"
              />
              <button
                type="submit"
                className="rounded-md bg-ink px-5 py-3 text-sm font-semibold text-paper hover:bg-indigo hover:text-paper transition-all cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
}
