export type SolutionSubtopic = {
  title: string;
  desc: string;
  image: string;
};

export type Solution = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  icon: "diamond" | "square" | "hex" | "triangle" | "circle" | "downTriangle";
  heroImage: string;
  subtopics: SolutionSubtopic[];
};

export const solutions: Solution[] = [
  {
    slug: "offshore-web-development-company",
    title: "Offshore web development",
    summary: "Predictable, transparent offshore delivery model built for scale.",
    description:
      "Riolabz delivers structured offshore web development solutions from India, combining standardized requirements mapping, code auditing, and predictable scrum methodologies to scale your web capabilities.",
    icon: "diamond",
    heroImage: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
    subtopics: [
      {
        title: "Standardized Offshoring Model",
        desc: "Operating on structured requirements mapping, code reviews, and transparent sprint dashboards to keep your web deliverables completely aligned.",
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80",
      },
      {
        title: "Cost-Effective Development Scaling",
        desc: "Access senior tech resources in India without the payroll constraints, administrative overhead, and recruitment delays of in-house hiring.",
        image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80",
      },
      {
        title: "Secure IP & Data Policies",
        desc: "Maintaining strict data security standards, confidential NDA agreements, and clean intellectual property transfers on every project launch.",
        image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80",
      },
    ],
  },
  {
    slug: "remote-software-development-team",
    title: "Remote dev teams",
    summary: "Dedicated offshore engineers who plug directly into your workflow.",
    description:
      "Augment your active engineering workflows with remote developers who integrate directly into your daily communications, standups, and codebase systems.",
    icon: "downTriangle",
    heroImage: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1200&q=80",
    subtopics: [
      {
        title: "Slack & GitHub Integration",
        desc: "Remote developers sync directly into your daily standups, Jira boards, Slack channels, and repository PR review schedules.",
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80",
      },
      {
        title: "Sprint-Based Scrum Reporting",
        desc: "Operating in bi-weekly sprint increments with detailed demonstration sessions, status tracking, and deployed code reviews.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
      },
      {
        title: "Senior Engineering Specialists",
        desc: "Instant onboarding of experienced full-stack engineers specializing in React, Next.js, Node, and cloud-scale infrastructures.",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
      },
    ],
  },
  {
    slug: "startup-software-development",
    title: "Startup software development",
    summary: "Structured MVP delivery and clear product architecture guidance.",
    description:
      "We partner with early-stage founders to translate product concepts into modular, stable MVPs ready for seed funding and user validation.",
    icon: "hex",
    heroImage: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
    subtopics: [
      {
        title: "Structured 90-Day MVP Delivery",
        desc: "Engineering core interactive features fast, optimizing load latency and user flows to test market traction without overbuilding.",
        image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80",
      },
      {
        title: "Modular Code Foundations",
        desc: "Structuring microservices and decoupled databases that prevent tech debt bottlenecks during post-launch scaling sprints.",
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80",
      },
      {
        title: "Launch & Architecture Advisory",
        desc: "Advising on database structures, hosting providers, sitemaps, analytics setups, and compliance standards before launch.",
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80",
      },
    ],
  },
];
