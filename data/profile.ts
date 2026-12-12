export const profile = {
  hero: {
    name: "Elsaed Elbarshly",
    title: "Software Engineer",
    ctas: [
      // No file behind this: the CV PDF is generated from this data on click (utils/cv-pdf.ts)
      { label: "Download CV" },
      { label: "Get in touch", href: "mailto:eelbarshly@gmail.com" },
    ],
  },
  // Only used by the generated PDF CV (utils/cv-pdf.ts), laid out like the Amazon SDE CV.
  // Everything else in the CV comes from the same data the site shows.
  cv: {
    fileName: "Elsaed_Elbarshly_Software_Engineer.pdf",
    headline: "Software Engineer | Backend, Python, Distributed Systems",
    location: "Cairo, Egypt, open to relocation",
    links: [
      { label: "linkedin.com/in/elsaeed-elbarshly", href: "https://www.linkedin.com/in/elsaeed-elbarshly/" },
      { label: "github.com/saedelbarshly", href: "https://github.com/saedelbarshly" },
    ],
  },
  about: {
    blurb:
      "Software engineer with 3+ years of building and running backend systems in production. I've designed and scaled applications across different technology stacks, from marketplaces and logistics platforms to enterprise services handling 100K+ requests a day, and several of them are live today serving real customers. Lately most of my work has been on AI-heavy applications: document intelligence, retrieval pipelines and AI agents built into existing products. I stay with what I ship after launch, monitoring it, tracking down failures and keeping it fast as it grows.",
    companies: [
      {
        name: "FlairsTech",
        image: "/flairstech.png",
        href: "https://www.linkedin.com/company/flairstech/",
      },
      {
        name: "True ventures",
        href: "https://alalmiyalhura.com",
        image: "/trueventures.jpeg",
      },
      {
        name: "Pickappo",
        image: "/pickappo.jpg",
        href: "https://www.linkedin.com/company/pickappo/",
      },
      {
        name: "Technomasr For Web Solutions",
        image: "/techno.jpg",
        href: "https://www.linkedin.com/company/technomasr/",
      },
    ],
    // Kept stack-agnostic on purpose: what I build, not which language I build it in.
    doing: [
      {
        title: "AI-Powered Applications",
        text: "Building AI into real products: document intelligence, retrieval and agents that work safely with existing systems.",
      },
      {
        title: "Scalable Backend Systems",
        text: "Designing services and APIs that stay fast and reliable as traffic grows, in whichever stack fits the job.",
      },
      {
        title: "Cloud & Delivery",
        text: "Running applications in the cloud with automated pipelines, quality gates and monitoring in production.",
      },
      {
        title: "Third-Party Integrations",
        text: "Connecting products to payment, shipping and partner APIs, built to handle retries and failures.",
      },
    ],
    responsibilities: [
      "Own features from design to production, and stay with them after launch",
      "Design data models and APIs that web, mobile and partner teams can build on",
      "Find and fix performance bottlenecks with caching, indexing and background processing",
      "Secure systems with solid authentication, authorization and audit trails",
      "Monitor production, trace failures to their root cause and keep services up",
      "Review code and mentor engineers to keep quality steady across the team",
    ],
  },
  education: [
    {
      degree: "B.Sc. Computer Science",
      school: "Mansoura University",
      start: "Aug 2018",
      end: "Aug 2022",
    },
  ],
  // Each story is "what changed" (lead) followed by "how I did it" (detail).
  experience: [
    {
      role: "Senior Software Developer",
      company: "FlairsTech",
      image: "/flairstech.png",
      location: "Cairo, Egypt (Hybrid)",
      start: "Aug 2026",
      end: "Nov 2026",
      context: "Brought AI features to an estimation product running on an existing ASP.NET Core platform.",
      stories: [
        {
          lead: "Made engineering documents searchable for an AI estimation product",
          detail: "by designing and owning an async Python/FastAPI pipeline (OCR, chunking, embeddings, pgvector search) from design review to production.",
        },
        {
          lead: "Sped up document processing and search",
          detail: "by batching embedding calls, tuning pgvector indexes and moving OCR into background workers that skip duplicate files by SHA-256 hash.",
        },
        {
          lead: "Shipped AI features into the platform with no changes to its core modules",
          detail: "by building separate FastAPI microservices that connect over REST APIs and OAuth 2.0.",
        },
        {
          lead: "Gave AI agents scoped, auditable access to project data and documents",
          detail: "by building an MCP server with tool calling and memory workflows, and logging every tool call.",
        },
      ],
    },
    {
      role: "Backend Engineer",
      company: "True ventures",
      image: "/trueventures.jpeg",
      location: "Cairo, Egypt",
      start: "Nov 2024",
      end: "Jul 2026",
      context: "Built and ran services for enterprise client applications in a 14-engineer Agile team.",
      stories: [
        {
          lead: "Kept services handling 100K+ daily requests at 99.9% uptime",
          detail: "by owning their API design, caching and queries.",
        },
        {
          lead: "Cut p95 API latency by about 35% on the busiest endpoints",
          detail: "by adding Redis caching, removing N+1 queries and adding missing database indexes.",
        },
        {
          lead: "Reduced production issue-resolution time by 30%",
          detail: "by building AI-assisted log monitoring and issue triage, and by tracing failures to their root cause across services.",
        },
        {
          lead: "Raised release quality across the team",
          detail: "by adding CI/CD quality gates in GitHub Actions with SonarQube code checks.",
        },
        {
          lead: "Helped 2 junior engineers grow",
          detail: "by mentoring them on code review, testing and debugging production issues.",
        },
      ],
    },
    {
      role: "Backend Developer",
      company: "Pickappo",
      image: "/pickappo.jpg",
      location: "Saudi Arabia (Remote)",
      start: "Jan 2024",
      end: "Oct 2024",
      context: "Connected delivery apps with logistics companies on one platform.",
      stories: [
        {
          lead: "Unified operations for 100K+ daily orders across 50+ delivery apps and 300+ logistics companies",
          detail: "by building the backend APIs and a central operations dashboard.",
        },
        {
          lead: "Delivered live location updates for 200K+ delivery captains",
          detail: "by streaming them through RabbitMQ, with retries and failure handling around external partner APIs.",
        },
        {
          lead: "Cut new logistics partner onboarding from about 2 weeks to 3 days",
          detail: "by building a standard integration API, an onboarding workflow and docs for partner developers.",
        },
        {
          lead: "Kept code quality steady as the team shipped",
          detail: "by reviewing 10+ pull requests a week for the backend team.",
        },
      ],
    },
    {
      role: "Backend Developer",
      company: "Technomasr For Web Solutions",
      image: "/techno.jpg",
      location: "Mansoura, Egypt",
      start: "Mar 2023",
      end: "Dec 2023",
      context: "Built backends for several clients at a software house.",
      stories: [
        {
          lead: "Delivered CRM, e-commerce and e-grocery backends for 5+ clients",
          detail: "including REST APIs and payment integrations.",
        },
        {
          lead: "Cut slowest-query response times by up to 60%",
          detail: "by profiling MySQL queries, adding indexes and refactoring with tests.",
        },
      ],
    },
  ],
  projects: [
    // Same shape for every project so the cards line up:
    // tagline, 3 metrics, stories ("what" in bold + "how"), stack, links.
    {
      name: "Aaleyat",
      tagline: "Equipment rental and logistics marketplace for the UAE and Saudi Arabia",
      role: "Backend Engineer",
      image: "/aaleyat.png",
      date: "Apr 2026",
      metrics: [
        { value: "1,000+", label: "Customers" },
        { value: "200+", label: "Suppliers" },
        { value: "500+", label: "Bookings" },
      ],
      stories: [
        {
          lead: "Designed one backend for 4 apps",
          detail: "(client, driver, supplier dashboard and admin panel), so every side of a rental works from the same data and rules.",
        },
        {
          lead: "Modelled each rental as a state machine",
          detail: "with the State pattern. It drives live order tracking and writes every status change to an audit log.",
        },
        {
          lead: "Took payments through multiple gateways",
          detail: "with webhooks that confirm each payment automatically.",
        },
        {
          lead: "Kept it fast under load",
          detail: "with Redis caching, database indexes and tuned background queues, plus WebSocket chat between customers, drivers and suppliers.",
        },
      ],
      stack: ["PHP", "Laravel", "MySQL", "Redis", "WebSockets"],
      links: [{ label: "Website", href: "https://aaleyat.com/" }],
      cv: {
        title: "Aaleyat, equipment-rental marketplace (live)",
        link: { label: "aaleyat.com", href: "https://aaleyat.com/" },
        summary: "Built the backend for 4 apps serving 1,000+ customers, 200+ suppliers and 500+ bookings: REST APIs, real-time tracking, payments, webhooks and Redis-backed background jobs.",
      },
    },
    {
      name: "Mkhdom",
      tagline: "Service marketplace in Saudi Arabia",
      role: "Backend Engineer",
      image: "/mkhdom.png",
      date: "Mar 2025",
      metrics: [
        { value: "15,000+", label: "Users" },
        { value: "50K+ SAR", label: "Payments" },
        { value: "70%+", label: "Faster" },
      ],
      stories: [
        {
          lead: "Made the platform over 70% faster after launch",
          detail: "by finding the bottlenecks in production, adding database indexes, optimizing queues and restructuring the code.",
        },
        {
          lead: "Processed 50,000+ SAR in payments",
          detail: "through secure payment gateways, with webhooks that confirm and record every payment automatically.",
        },
        {
          lead: "Added real-time chat for 15,000+ users",
          detail: "using Node.js and Redis alongside the main backend, with high-volume notifications and full audit logging.",
        },
      ],
      stack: ["PHP", "Laravel", "Node.js", "Redis", "MySQL"],
      links: [
        {
          label: "Play Store",
          href: "https://play.google.com/store/apps/details?id=com.alalmiyalhura.mkhdom",
        },
      ],
      cv: {
        title: "Mkhdom, service marketplace (live)",
        link: { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.alalmiyalhura.mkhdom" },
        summary: "Made the platform over 70% faster after launch with database indexes, queue tuning and code restructuring; processed 50,000+ SAR in payments for 15,000+ users.",
      },
    },
    {
      name: "Babylon Market",
      tagline: "B2B2C marketplace on web and mobile",
      role: "Backend Lead",
      initials: "BM",
      date: "Jun 2025",
      metrics: [
        { value: "100K+", label: "Users" },
        { value: "1M+", label: "Rows imported" },
        { value: "Web + mobile", label: "Platforms" },
      ],
      stories: [
        {
          lead: "Designed a catalog that fits any product type",
          detail: "using an EAV model, with inventory synced in real time across vendors.",
        },
        {
          lead: "Imported 1M+ supplier rows without slowing the site",
          detail: "by splitting Excel files into chunks processed by queued background jobs.",
        },
        {
          lead: "Let the business add payment and shipping providers without touching order logic",
          detail: "using the Strategy pattern, DTOs and retry-safe webhooks, with the order lifecycle modelled in the State pattern.",
        },
        {
          lead: "Built the commerce features vendors rely on:",
          detail: "subscriptions, bulk buying with per-supplier price lists, loyalty points that turn into vouchers, and coupon campaigns.",
        },
      ],
      stack: ["PHP", "Laravel", "MySQL", "Queues", "WebSockets"],
      links: [{ label: "Website", href: "https://babylon-market.com/" }],
      cv: {
        title: "Babylon Market, B2B2C marketplace (live)",
        link: { label: "babylon-market.com", href: "https://babylon-market.com/" },
        summary: "Led backend for 100K+ users; imported 1M+ spreadsheet rows without blocking requests using chunked queue jobs.",
      },
    },
  ],
  // Grouped like the Amazon CV so the same data can feed a generated PDF later.
  // Each category: icon key, one-line summary, then either `items` or labelled `groups`.
  skills: [
    {
      title: "Languages",
      icon: "code",
      summary: "I've shipped production code in several languages and pick the one that fits the problem.",
      items: ["Python", "PHP", "JavaScript (Node.js)", "SQL", "Java (basic)"],
    },
    {
      title: "Backend & APIs",
      icon: "server",
      summary: "Services built across different stacks, from modular monoliths to separate microservices.",
      items: [
        "FastAPI",
        "Laravel",
        "Symfony",
        "ASP.NET Core",
        "Express",
        "SQLAlchemy",
        "Alembic",
        "REST APIs",
        "Webhooks",
        "Background jobs",
        "Microservices",
        "Modular monoliths",
      ],
    },
    {
      title: "Databases",
      icon: "database",
      summary: "Relational, document and vector stores, with schema design, indexing and query tuning.",
      groups: [
        { label: "SQL", items: ["PostgreSQL", "MySQL", "SQL Server"] },
        { label: "NoSQL", items: ["MongoDB"] },
        { label: "Vector", items: ["pgvector", "Qdrant"] },
        { label: "Design", items: ["Indexing", "Query optimization", "EAV modelling"] },
      ],
    },
    {
      title: "Caching & Messaging",
      icon: "bolt",
      summary: "Taking load off the database and moving slow work out of the request path.",
      items: [
        "Redis",
        "Cache-aside pattern",
        "TTL & invalidation",
        "RabbitMQ",
        "AWS SQS",
        "Queues & workers",
        "Retries & failure handling",
      ],
    },
    {
      title: "AI Engineering",
      icon: "sparkles",
      summary: "AI features built into real products, from document ingestion to agents with scoped access.",
      items: [
        "RAG",
        "Embeddings",
        "Vector search",
        "OCR",
        "LLM tool calling",
        "AI agents",
        "MCP servers",
        "Prompt injection awareness",
      ],
    },
    {
      title: "Security",
      icon: "lock",
      summary: "Securing APIs, payments and file handling, and keeping a record of who did what.",
      items: [
        "OAuth 2.0",
        "JWT",
        "Secure API authentication",
        "Payment gateway integration",
        "Secure file upload & SHA-256 validation",
        "Scoped access for AI agents",
        "Audit logging",
      ],
    },
    {
      title: "Cloud & DevOps",
      icon: "cloud",
      summary: "Shipping through CI/CD with quality gates, and watching what runs in production.",
      items: [
        "AWS (Lambda, EC2, S3, SQS, IAM, CloudWatch)",
        "Docker",
        "GitHub Actions",
        "GitLab CI/CD",
        "Jenkins",
        "SonarQube",
        "Prometheus",
        "Grafana",
      ],
    },
    {
      title: "Engineering Practices",
      icon: "check",
      summary: "How I design and ship, and how I work with a team.",
      items: [
        "System design",
        "Design patterns (Strategy, State, DTO)",
        "SOLID",
        "Unit & integration testing",
        "Code reviews",
        "Agile / Scrum",
      ],
    },
  ],
  contact: {
    email: "eelbarshly@gmail.com",
    phone: "+20 122 484 5766",
    location: "Cairo, Egypt",
    links: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/elsaeed-elbarshly/",
      },
    ],
  },
  // Additional Information page: same "lead + detail" shape as the stories elsewhere.
  leadership: [
    {
      lead: "Trained in ownership and accountability",
      detail: "through FlairsTech's leadership program: owning a problem end to end and taking responsibility for the outcome, not just the task.",
    },
    {
      lead: "Mentored 2 junior engineers",
      detail: "on code review, testing and debugging production issues.",
    },
    {
      lead: "Reviewed 10+ pull requests a week",
      detail: "to keep code quality steady as the team shipped.",
    },
    {
      lead: "Worked closely with frontend, mobile and product teams",
      detail: "so every feature shipped as one piece across platforms.",
    },
  ],
  growth: [
    {
      lead: "Problem solving and algorithms",
      detail: "I solve algorithm problems regularly to keep my reasoning sharp and my code efficient.",
    },
    {
      lead: "System design",
      detail: "I'm studying how large systems are designed and scaled, and the trade-offs behind each choice.",
    },
    {
      lead: "Going deep",
      detail: "When something breaks or surprises me, I dig until I understand why, not just how to make it go away.",
    },
  ],
  certificates: [
    {
      name: "Leadership Program",
      institution: "FlairsTech",
      date: "2026",
    },
    {
      name: "Web Development using PHP/MySQL/Laravel",
      institution: "NTI",
      date: "Feb 2022",
    },
    { name: "Web Design", institution: "NTI", date: "Sep 2021" },
  ],
};
