export type ServiceSubtopic = {
  title: string;
  desc: string;
  image: string;
};

export type Service = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  icon: "diamond" | "square" | "hex" | "triangle" | "circle" | "downTriangle";
  heroImage: string;
  subtopics: ServiceSubtopic[];
};

export const services: Service[] = [
  {
    slug: "web-design-and-development",
    title: "Web design & development",
    summary: "Custom, SEO-structured builds engineered for performance and growth.",
    description:
      "We design and build websites as scalable business systems — combining standards-based front-end development, clean information architecture, and measurable outcomes like faster load times and stable Core Web Vitals.",
    icon: "diamond",
    heroImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    subtopics: [
      {
        title: "UI/UX Design for Conversion",
        desc: "Crafting intuitive layouts, visual design systems, and high-fidelity wireframes that align user behavior with your business conversion funnel and reduce cognitive load.",
        image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=600&q=80",
      },
      {
        title: "Front-End Architecture",
        desc: "Implementing responsive web layouts using modern semantic HTML5, CSS3, and JavaScript patterns for lightning-fast loads and cross-browser reliability.",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80",
      },
      {
        title: "SEO-Friendly Foundation",
        desc: "Structuring DOM hierarchy, URLs, metadata tags, and internal link flows from the start to guarantee crawler discovery and AI search engine ranking success.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
      },
    ],
  },
  {
    slug: "ecommerce-website-development",
    title: "Ecommerce website development",
    summary: "Catalog, checkout, payments, and fulfilment as one integrated system.",
    description:
      "From product listings to inventory logic and backend administration, we build ecommerce platforms that handle the full lifecycle of an online store.",
    icon: "square",
    heroImage: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=1200&q=80",
    subtopics: [
      {
        title: "Custom Shopping Carts",
        desc: "Designing seamless click-to-cart operations and interactive checkout flows that minimize cart abandonment and secure transactions.",
        image: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=600&q=80",
      },
      {
        title: "Payment Gateway Integration",
        desc: "Integrating secure global credit gateways, local payments, invoice generations, and SSL layers for transparent checkout protection.",
        image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=600&q=80",
      },
      {
        title: "Inventory & Fulfillment Sync",
        desc: "Synchronizing stock lists, delivery trackers, backorders, and automated e-mail updates into one clean administrative dashboard.",
        image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
      },
    ],
  },
  {
    slug: "mobile-application-development",
    title: "Mobile application development",
    summary: "Native-feeling iOS and Android apps aligned to real business goals.",
    description:
      "We build scalable mobile applications for iOS and Android, designed around real user journeys rather than generic templates.",
    icon: "hex",
    heroImage: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80",
    subtopics: [
      {
        title: "Native iOS & Android Frameworks",
        desc: "Writing optimized Swift and Kotlin codebases that exploit hardware capabilities and provide fluid, high-performance interface navigation.",
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80",
      },
      {
        title: "RESTful API Integrations",
        desc: "Connecting dynamic client views to backend databases and web hooks via highly secure, optimized JSON API network nodes.",
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80",
      },
      {
        title: "Offline Data Cache Sync",
        desc: "Enabling local storage caching so mobile users can interact with business logs and update profiles offline without cell network disruption.",
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=80",
      },
    ],
  },
  {
    slug: "seo-digital-marketing",
    title: "SEO & digital marketing",
    summary: "Search visibility built into architecture, not bolted on after launch.",
    description:
      "SEO is embedded at the architecture level — URLs, navigation, metadata, and internal linking are structured for discoverability from day one.",
    icon: "triangle",
    heroImage: "https://images.unsplash.com/photo-1434626881859-194d67b2b86f?auto=format&fit=crop&w=1200&q=80",
    subtopics: [
      {
        title: "Keyword & Search Intent Mapping",
        desc: "Analyzing search query trends and customer intent patterns to structure landing page copies for highest relevance and organic rankings.",
        image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80",
      },
      {
        title: "Technical Site Audits",
        desc: "Auditing sitemap protocols, robots index commands, link redirects, and duplicate tags to guarantee optimal search crawler indexing.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
      },
      {
        title: "Inbound Authority Building",
        desc: "Planning insights campaigns and educational resource updates that naturally attract organic high-quality backlinks and build domain authority.",
        image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=600&q=80",
      },
    ],
  },
  {
    slug: "hosting-and-server-management",
    title: "Hosting & server management",
    summary: "Managed servers and cloud services that scale with traffic, not against it.",
    description:
      "Ongoing hosting, server management, and cloud infrastructure support so your platform stays fast and stable as it grows.",
    icon: "circle",
    heroImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
    subtopics: [
      {
        title: "Dedicated Cloud Infrastructure",
        desc: "Provisioning custom CPU, SSD arrays, and network firewalls optimized specifically for enterprise database workload stability.",
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80",
      },
      {
        title: "Incremental Offsite Backups",
        desc: "Scheduling hourly offsite backups with fast recovery points to shield user databases from database server runtime failures.",
        image: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=600&q=80",
      },
      {
        title: "CI/CD & DevOps Support",
        desc: "Configuring container clusters, automated testing triggers, and code build pipelines for modern continuous integration delivery.",
        image: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?auto=format&fit=crop&w=600&q=80",
      },
    ],
  },
  {
    slug: "video-creation-services",
    title: "Video creation services",
    summary: "Corporate videos, explainers, and promotional videos focused on message clarity.",
    description:
      "Process-driven video creation services focused on message clarity, brand control, and business communication across products, teams, and markets.",
    icon: "downTriangle",
    heroImage: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80",
    subtopics: [
      {
        title: "SaaS Explainer Animations",
        desc: "Creating conceptual motion graphics that present product features and tech architectures in under 90 seconds to improve conversions.",
        image: "https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=600&q=80",
      },
      {
        title: "Corporate Storytelling",
        desc: "Filming team interviews, corporate history highlights, and client reviews centered on message clarity and professional editing.",
        image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=600&q=80",
      },
      {
        title: "Advanced Post-Production",
        desc: "Applying color grading, multi-layered sound design, and custom title animations aligned directly to brand visual guidelines.",
        image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=600&q=80",
      },
    ],
  },
  {
    slug: "google-cloud-services",
    title: "Google Cloud services",
    summary: "GCP migration, setup, architecture design, and cost optimization.",
    description:
      "Scale your business with Google Cloud. Get expert cloud migration, DevOps support, infrastructure management, and cost optimization.",
    icon: "triangle",
    heroImage: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=1200&q=80",
    subtopics: [
      {
        title: "GCP Migration & Hosting",
        desc: "Deploying secure Compute Engine nodes, App Engines, and BigQuery analytic datasets to deliver fast, scalable global networks.",
        image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=600&q=80",
      },
      {
        title: "Cloud Cost Auditing",
        desc: "Reviewing server resources, dynamic auto-scaling thresholds, and inactive cloud resources to optimize monthly GCP expenditures.",
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80",
      },
      {
        title: "Kubernetes Containers (GKE)",
        desc: "Automating server container management configurations and continuous deployment pathways on Kubernetes clusters.",
        image: "https://images.unsplash.com/photo-1597852074816-d933c7d2b988?auto=format&fit=crop&w=600&q=80",
      },
    ],
  },
  {
    slug: "business-email-services",
    title: "Business email services",
    summary: "Google Workspace, Microsoft 365, AWS, and Zoho Mail setups.",
    description:
      "Get secure business email services. We offer setup, migration, and management for Google Workspace, Microsoft 365, AWS, and Zoho Mail.",
    icon: "square",
    heroImage: "https://images.unsplash.com/photo-1557200134-90327ee9fafa?auto=format&fit=crop&w=1200&q=80",
    subtopics: [
      {
        title: "Google Workspace Deployments",
        desc: "Configuring custom business domains, team email aliases, and shared cloud folders to establish unified collaboration channels.",
        image: "https://images.unsplash.com/photo-1557200134-90327ee9fafa?auto=format&fit=crop&w=600&q=80",
      },
      {
        title: "Microsoft 365 Integration",
        desc: "Migrating mail accounts, Teams settings, and unified document directories to Microsoft Exchange servers with zero service loss.",
        image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80",
      },
      {
        title: "Secure Zoho Mail Setups",
        desc: "Configuring budget-focused customized business email servers with advanced spam filtering, storage tools, and DKIM verification.",
        image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80",
      },
    ],
  },
  {
    slug: "cloud-managed-services",
    title: "Cloud managed services",
    summary: "24/7 cloud monitoring, backups, security, and DevOps support.",
    description:
      "Reliable cloud managed services with 24/7 monitoring, security, cost optimization, and DevOps support across AWS, Azure, and Google Cloud.",
    icon: "diamond",
    heroImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
    subtopics: [
      {
        title: "24/7 Infrastructure Monitoring",
        desc: "Configuring heartbeats and automatic alert logs to identify and patch system bottlenecks before users encounter latency issues.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
      },
      {
        title: "Cloud Security Compliance",
        desc: "Enabling strict encryption-at-rest, access token logging, firewall policies, and regular security checks to keep user databases safe.",
        image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80",
      },
      {
        title: "Auto-Scaling Architectures",
        desc: "Configuring dynamic server instances scaling in response to database query bursts to maintain performance during peak traffic.",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
      },
    ],
  },
];
