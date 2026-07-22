import Link from "next/link";
import ScrollReveal from "@/components/animations/ScrollReveal";

const blogPosts = [
  {
    slug: "offshore-development-startup-mvp",
    title: "How Offshore Development Teams Accelerate Startup MVPs",
    category: "Strategy",
    date: "July 12, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    content: `
      Building an early-stage software product is a race against time and burn rate. For startups, the speed at which an idea is translated into a working Minimum Viable Product (MVP) determines success or failure. This is where dedicated offshore development teams offer a significant competitive advantage.
      
      ### 1. Predictable Velocity
      Offshore sprint structures provide standardized, predictable shipping velocities. Instead of hiring local engineers which could take months, a pre-assembled agile team can deploy immediately. This keeps startup momentum focused on validating features rather than recruiting.
      
      ### 2. High Engineering Standards
      Working with an offshore partner doesn't mean compromising on architecture quality. Standard workflows including TypeScript, Next.js, and CI/CD automated test integrations ensure modular, clean code that is ready to scale when seed funding arrives.
      
      ### 3. Resource Efficiency
      Startups must stretch capital. Working with offshore resources reduces payroll and equipment overhead, allowing founders to allocate more funding to customer acquisition and product-market validation.
    `,
  },
  {
    slug: "nextjs-framework-enterprise-scale",
    title: "Why Next.js is Our Core Framework for Enterprise Scale",
    category: "Engineering",
    date: "June 28, 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    content: `
      In modern web architecture, rendering choices directly dictate business metrics like conversions, latency, and search engine optimization. Enterprise websites need to be fast, interactive, and search-discoverable at scale. This is why Next.js remains our standard choice for backend-heavy web development.
      
      ### 1. Rendering Versatility (SSR & SSG)
      Next.js allows developers to mix static generation (SSG) for high-traffic landing pages with server-side rendering (SSR) for dynamic user dashboards within the same codebase. This ensures the fastest initial load speed while maintaining real-time data integrity.
      
      ### 2. Dynamic Performance Optimizations
      Out-of-the-box features like image compression, dynamic route prefetching, and code splitting significantly reduce the bundle sizes delivered to clients. This ensures a consistent and premium user experience regardless of screen widths.
      
      ### 3. SEO-Ready Out of the Box
      Because pages are pre-rendered on the server, search engines can easily parse meta metadata and layout semantic tags instantly. This guarantees faster indexing rates and superior performance on Google Core Web Vitals.
    `,
  },
  {
    slug: "ux-principles-high-converting-landing-pages",
    title: "Design Principles for High-Converting Landing Pages",
    category: "Web Design",
    date: "June 15, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=800&q=80",
    content: `
      A premium web design isn't just about beautiful aesthetic palettes; it is about guiding visitors seamlessly toward a conversion decision. Whether the goal is booking a patient slot or starting a software trial, these principles shape high-performance page interactions.
      
      ### 1. Focus on Information Hierarchy
      The top-fold banner must define the core value proposition in under 3 seconds. Using clear slides, minimal titles, and contrasting call-to-actions (CTAs) keeps users focused on what matters most.
      
      ### 2. Reduce Cognitive Load
      Limit the number of competing options. Clean margins, spacious grids, and logical sections like FAQ accordions help break down complex pricing structures and feature blocks, preventing user fatigue.
      
      ### 3. Micro-Animations for Feedback
      Subtle entry animations (like smooth viewport scroll reveals and interactive button highlights) validate user scroll actions and keep the experience responsive and modern without slowing down the site.
    `,
  },
  {
    slug: "google-core-web-vitals-optimization",
    title: "Navigating Google's Core Web Vitals in 2026",
    category: "Marketing",
    date: "May 30, 2026",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    content: `
      Google's Core Web Vitals metrics are critical rankings components. Sites that fail to meet Largest Contentful Paint (LCP), Interaction to Next Paint (INP), and Cumulative Layout Shift (CLS) guidelines are penalized in search results.
      
      ### 1. Optimizing LCP (Largest Contentful Paint)
      Reduce asset download times by serving compressed modern image formats like WebP or AVIF, and deferring non-critical scripts. Prefetching route bundles also ensures pages render instantly.
      
      ### 2. Eliminating CLS (Cumulative Layout Shift)
      Ensure all visual items (like frames, custom ads, and graphic components) have defined width/height aspect ratios. This prevents sections from shifting dynamically as elements finish loading.
      
      ### 3. Custom Performance Audits
      Frequently monitor bundle weight using Lighthouse audits and React profile tools. Keeping package sizes light guarantees seamless navigation even on slower 3G networks.
    `,
  },
  {
    slug: "serverless-hosting-managed-networks",
    title: "Serverless Architecture vs. Managed Dedicated Hosting",
    category: "Engineering",
    date: "May 14, 2026",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=800&q=80",
    content: `
      Deciding how to deploy and scale custom software applications directly impacts server costs and engineering overhead. Choosing between serverless computing and managed dedicated networks requires evaluating traffic parameters.
      
      ### 1. Serverless Scalability
      Serverless platforms dynamically scale up and down in response to incoming client requests. This is perfect for apps with highly variable traffic patterns, ensuring developers only pay for active resource usage.
      
      ### 2. Managed Dedicated Infrastructure
      For enterprise systems with high base loads, managed dedicated infrastructure offers fixed monthly costs and complete control over database optimization, firewalls, and server-side compliance configurations.
      
      ### 3. Hybrid Strategies
      Many enterprises adopt a hybrid approach: static frontend pages are served via serverless edges, while secure data calls are routed to a central dedicated cluster.
    `,
  },
];

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="mx-auto max-w-xl text-center py-20">
        <h1 className="text-2xl font-bold text-ink">Article not found</h1>
        <Link href="/blogs" className="mt-4 inline-block text-indigo hover:underline text-sm font-mono">
          ← BACK TO BLOGS
        </Link>
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-20 md:px-8 font-sans">
      <ScrollReveal className="mb-6">
        <Link href="/blogs" className="group inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-slate hover:text-indigo transition-colors cursor-pointer mb-8">
          <span className="inline-block transition-transform duration-300 group-hover:-translate-x-1">←</span> BACK TO BLOGS
        </Link>
        <div className="flex items-center gap-3 text-xs font-mono text-slate mb-4">
          <span className="rounded-md bg-indigo/10 text-indigo px-2.5 py-0.5 uppercase">
            {post.category}
          </span>
          <span>{post.date}</span>
          <span>·</span>
          <span>{post.readTime}</span>
        </div>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl md:text-5xl leading-tight mb-8">
          {post.title}
        </h1>
      </ScrollReveal>

      {/* Image Banner */}
      <ScrollReveal delay={50} className="mb-10 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-line bg-paper-2">
        <img src={post.image} alt={post.title} className="h-full w-full object-cover" />
      </ScrollReveal>

      {/* Long-form Content */}
      <ScrollReveal delay={100} className="prose prose-slate max-w-none text-slate text-[15.5px] leading-relaxed space-y-6">
        {post.content.trim().split("\n\n").map((paragraph, index) => {
          const text = paragraph.trim();
          if (text.startsWith("###")) {
            return (
              <h3 key={index} className="text-xl font-bold text-ink pt-4 tracking-tight">
                {text.replace("###", "").trim()}
              </h3>
            );
          }
          return <p key={index}>{text}</p>;
        })}
      </ScrollReveal>

      {/* Divider */}
      <div className="border-t border-line mt-16 pt-8 flex justify-between items-center">
        <Link href="/blogs" className="text-xs font-mono text-indigo hover:text-indigo-dim">
          ← BACK TO BLOGS
        </Link>
        <Link href="/contact" className="text-xs font-mono text-indigo hover:text-indigo-dim">
          START A PROJECT WITH US →
        </Link>
      </div>
    </main>
  );
}
