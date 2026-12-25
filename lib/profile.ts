import type { GlassOptics } from "@/components/liquid-glass";

/**
 * Tuned Liquid Glass optics calibrated to the Moon Haze palette:
 * Midnight Slate (#222836) dark tint + warm Moon Parchment (#E2D8C7) inner rim.
 */
export const MOON_CARD_OPTICS: GlassOptics = {
  tintColor: "#222836",
  borderColor: "#E2D8C7",
  borderAlpha: 0.26,
  borderWidth: 1,
  outlineColor: "#000000",
  outlineAlpha: 0.22,
  saturation: 1.35,
  dark: {
    tintColor: "#222836",
    tint: 0.56,
    borderColor: "#E2D8C7",
    borderAlpha: 0.28,
    outlineColor: "#000000",
    outlineAlpha: 0.24,
  },
};

export const MOON_DENSE_CARD_OPTICS: GlassOptics = {
  ...MOON_CARD_OPTICS,
  dark: {
    tintColor: "#222836",
    tint: 0.72,
    borderColor: "#E2D8C7",
    borderAlpha: 0.22,
    outlineColor: "#000000",
    outlineAlpha: 0.24,
  },
};

export interface Affiliation {
  name: string;
  role: string;
  logo: string;
  logoClassName: string;
  type: "Company" | "University";
}

export interface ExperienceItem {
  role: string;
  company: string;
  logo?: string;
  period: string;
  location?: string;
  summary: string;
  bullets: string[];
  tags: string[];
}

export interface ImpactStat {
  metric: string;
  label: string;
  context: string;
}

export interface EventHighlight {
  title: string;
  role: string;
  date: string;
  summary: string;
  image: string;
  postSlug: string;
}

export const PROFILE = {
  name: "Hojin Ryoo",
  role: "Lead AI Engineer",
  company: "PwC",
  titleLine: "Lead AI Engineer at PwC",
  tagline:
    "I lead AI-native engineering teams—taking agentic systems from zero to working software across web, mobile, desktop, and APIs, and running hands-on workshops that help organizations actually ship with them.",
  location: "New York, NY",
  statusLabel: "New York, NY",
  assets: {
    resumePdf: "/assets/profile/hojin-ryoo-resume.pdf",
    headshot: "/assets/profile/hojin-ryoo-headshot.jpg",
  },
  links: {
    github: "https://github.com/hojin-ryoo",
    linkedin: "https://www.linkedin.com/in/hojinryoo/",
    x: "https://x.com/hojinryoo",
    contact: "/contact",
    booking:
      "https://calendar.proton.me/bookings#LYGEd8NTO0wdf0DeTgyw-v7iPLGy1PQuUp5h7C23EWQ=",
  },
  affiliations: [
    {
      name: "PwC",
      role: "Lead AI Engineer · Current",
      logo: "/assets/logos/pwc.svg",
      logoClassName: "h-7 w-auto",
      type: "Company",
    },
    {
      name: "General Motors",
      role: "AI/ML & SWE · Top 5%",
      logo: "/assets/logos/gm.svg",
      logoClassName: "h-8 w-8",
      type: "Company",
    },
    {
      name: "UIUC",
      role: "M.C.S. Computer Science · 4.00",
      logo: "/assets/logos/uiuc.svg",
      logoClassName: "h-8 w-auto",
      type: "University",
    },
    {
      name: "Penn State",
      role: "B.S. Data Sciences",
      logo: "/assets/logos/penn-state.svg",
      logoClassName: "h-4 w-auto",
      type: "University",
    },
  ] satisfies Affiliation[],
  bios: {
    full: `Hojin Ryoo is a Lead AI Engineer at PwC in New York with 6+ years of experience building scalable AI, ML, and cloud systems. At PwC, he leads 3 AI-native engineering teams (8+ engineers) delivering end-to-end products across web, mobile, desktop, and API services. His recent work spans a memory-enabled voice agent platform designed as a virtual meeting thought partner, multi-agent enterprise orchestration, and 20+ rapid proof-of-concept launches achieving 10× faster concept-to-demo cycles with AI coding agents. He also serves as a firm-wide AI SME and facilitates hands-on workshops including "The Vibe," PwC's AI Immersion Experience, and Cyber Exchange.

Previously at General Motors, Hojin spent over four years across AI/ML and cloud software engineering—earning top 5% and top 10% company-wide engineering recognition. There, he built an Azure-hosted LLM and RAG developer platform that boosted engineering productivity by 80% across 10 POCs, developed MLP, GNN, and CatBoost surrogate models that reduced physics simulation runtimes by 95%, modernized cloud CI/CD onto Terraform, and led Oracle-to-PostgreSQL migrations saving $50K per project.

Hojin holds a Master of Computer Science from the University of Illinois Urbana-Champaign (4.00 GPA) and a B.S. in Data Sciences from Penn State University.`,
  },
  impactStats: [
    {
      metric: "3 Teams",
      label: "100+ Engineers Mentored",
      context:
        "Leading AI-native product delivery across web, mobile, desktop & APIs while mentoring engineers",
    },
    {
      metric: "20+ POCs",
      label: "10× Faster Cycle Time",
      context:
        "Concept-to-demo AI systems & agentic workflows shipped using AI coding agents",
    },
    {
      metric: "6+ Years",
      label: "Production AI & Cloud",
      context:
        "Enterprise AI platforms, multi-agent systems & cloud architecture across PwC & GM",
    },
    {
      metric: "4.00",
      label: "UIUC M.C.S. GPA",
      context:
        "Graduate Computer Science completed while engineering full-time",
    },
  ] satisfies ImpactStat[],
  experience: [
    {
      role: "Lead AI Engineer",
      company: "PwC",
      logo: "/assets/logos/pwc.svg",
      period: "Aug 2025 – Present",
      location: "New York, NY",
      summary:
        "Leading 3 AI-native engineering teams (8+ engineers) across voice agents, multi-agent systems, rapid cross-platform delivery, and firm-wide AI workshops.",
      bullets: [
        "Lead 3 AI-native engineering teams (8+ engineers) shipping internal and client applications across web, mobile, desktop, and API services.",
        "Built a memory-enabled voice agent platform that acts as a real-time meeting thought partner and retains cross-session context.",
        "Shipped 20+ rapid proof-of-concept applications at 10× faster concept-to-demo speed using AI coding agents across the full SDLC.",
        "Advise executives and engineering teams as a firm-wide AI SME on architecture, tooling adoption, and high-ROI productivity workflows.",
        'Facilitate "The Vibe," PwC\'s AI Immersion Experience, and Cyber Exchange workshops turning design thinking into live AI prototypes.',
        "Evaluate newly procured AI developer tools as a first-wave adopter to transform internal engineering workstreams.",
      ],
      tags: ["AI Coding Agents", "Voice & Multi-Agent AI", "Team Leadership", "Facilitation"],
    },
    {
      role: "AI/ML Engineer",
      company: "General Motors",
      logo: "/assets/logos/gm.svg",
      period: "Sep 2023 – Aug 2025",
      location: "Warren, MI",
      summary:
        "Architected an Azure LLM/RAG developer platform, ML surrogate models for physics simulations, and Terraform cloud CI/CD.",
      bullets: [
        "Boosted engineering productivity 80% by building an Azure foundational LLM platform that powered 10 enterprise RAG POCs.",
        "Cut physics simulation runtime 95% and HPC costs 20% using MLP, GNN, and CatBoost surrogate models.",
        "Reduced deployment times 80% and service downtime 50% by migrating proprietary IaC pipelines to Terraform on Azure.",
        "Doubled user engagement with a no-code Databricks model runner, unlocking high-visibility ML initiatives for the team.",
        "Cut data sourcing time 80% and cleaning dev time 40% via automated ingestion metadata profiling and centralized storage.",
        "Recognized in the top 5% of engineers company-wide for technical impact and internal AI/Cloud advisory.",
      ],
      tags: ["Azure", "RAG / LLMs", "Databricks", "Terraform", "GNN / CatBoost"],
    },
    {
      role: "Software Engineer",
      company: "General Motors",
      logo: "/assets/logos/gm.svg",
      period: "May 2021 – Aug 2023",
      location: "Warren, MI",
      summary:
        "Modernized legacy enterprise platforms onto cloud-native microservices, Kubernetes, and PostgreSQL.",
      bullets: [
        "Led Oracle-to-PostgreSQL migrations that improved app performance 20% and saved $50K in licensing costs per project.",
        "Increased throughput 30% by re-architecting services onto event-driven microservices, Docker, and Kubernetes.",
        "Built full-stack testing and validation apps with Spring Boot, Quarkus, and Angular.",
        "Recognized in the top 10% of engineers company-wide for engineering delivery.",
      ],
      tags: ["Spring Boot", "Quarkus", "PostgreSQL", "Docker", "Kubernetes", "Angular"],
    },
  ] satisfies ExperienceItem[],
  education: [
    {
      degree: "Master of Computer Science (M.C.S.)",
      school: "University of Illinois Urbana-Champaign",
      logo: "/assets/logos/uiuc.svg",
      period: "Completed Aug 2023",
      detail: "4.00 / 4.00 GPA · Deep Learning for Healthcare, Machine Learning, Distributed Systems",
    },
    {
      degree: "B.S. in Data Sciences",
      school: "Penn State University",
      logo: "/assets/logos/penn-state.svg",
      period: "Completed May 2021",
      detail: "Applied Machine Learning, Statistical Modeling, Data Visualization",
    },
  ],
  eventHighlights: [
    {
      title: "CLEX 2026 — Japan (\"The Vibe\")",
      role: "International Facilitator & Presenter · Firm Partners",
      date: "May 2026",
      summary:
        "Traveled to Japan to facilitate a Vibe Coding session and present to firm partners on building live AI web prototypes to enhance client interactions.",
      image: "/blog/clex-2026-japan.jpg",
      postSlug: "pwc-clex-2026-japan",
    },
    {
      title: "PwC Emerging Tech Exchange (EmTech) 2026",
      role: "Speaker, Engineer & Live Demo Lead · 50 Senior Executives",
      date: "Mar 2026",
      summary:
        "Engineered and integrated a multi-agent-to-robotic-arm workshop where 50 senior executives built a full agentic stack—and led the live demo and Q&A on agent steering.",
      image: "/blog/emtech-2026/hojin-stage-demo.jpg",
      postSlug: "pwc-emtech-2026",
    },
    {
      title: "PwC AI Immersion Experience",
      role: "Facilitator · Human-Centered Innovation & Vibe Session",
      date: "Feb 2026",
      summary:
        "Facilitated design-thinking and rapid AI prototyping workshops for Associates; coached a team selected among the top three to present to peers.",
      image: "/blog/ai-immersion-experience.png",
      postSlug: "pwc-ai-immersion-experience",
    },
    {
      title: "PwC Cyber Exchange 2025",
      role: "Technical Builder & Rapid Prototyping Facilitator",
      date: "Dec 2025",
      summary:
        "Built agentic workflows and context-driven code generation on real cyber incident data for CISO leaders, and facilitated a live AI prototyping session.",
      image: "/blog/cyber-exchange-2025.png",
      postSlug: "pwc-cyber-exchange-2025",
    },
  ] satisfies EventHighlight[],
};
