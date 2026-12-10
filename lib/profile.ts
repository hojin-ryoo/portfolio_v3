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

export interface ExperienceItem {
  role: string;
  company: string;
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

export interface SpeakingTopic {
  id: string;
  title: string;
  audience: string;
  summary: string;
  takeaways: string[];
}

export interface EventHighlight {
  title: string;
  role: string;
  date: string;
  summary: string;
  image: string;
  postSlug: string;
}

export interface EnterpriseHighlight {
  id: string;
  category: string;
  title: string;
  context: string;
  summary: string;
  outcome: string;
  stack: string[];
}

export const PROFILE = {
  name: "Hojin Ryoo",
  role: "Lead AI Engineer",
  company: "PwC",
  titleLine: "Lead AI Engineer · Senior Associate at PwC",
  tagline:
    "Building production AI systems, agentic engineering workflows, and human-centered AI workshops.",
  location: "United States",
  statusLabel: "AI Systems & Advisory",
  assets: {
    resumePdf: "/assets/press/hojin-ryoo-resume.pdf",
    headshot: "/assets/press/hojin-ryoo-headshot.jpg",
    pressKitZip: "/assets/press/hojin-ryoo-press-kit.zip",
  },
  links: {
    github: "https://github.com/hojin-ryoo",
    linkedin: "https://www.linkedin.com/in/hojinryoo/",
    x: "https://x.com/hojinryoo",
    contact: "/contact",
  },
  bios: {
    oneLine:
      "Hojin Ryoo is a Lead AI Engineer at PwC specializing in rapid AI product prototyping, agentic coding workflows, and enterprise machine learning systems.",
    short:
      "Hojin Ryoo is a Lead AI Engineer and Senior Associate at PwC, where he serves as a firm-wide AI Subject Matter Expert, builds rapid proof-of-concept applications with AI coding agents, and facilitates hands-on AI innovation workshops. Previously at General Motors, he was recognized in the top 5% of engineers company-wide for building an Azure LLM/RAG developer platform and accelerating physics simulations by 95% with ML. He holds an M.C.S. from UIUC (4.00 GPA) and a B.S. in Data Sciences from Penn State.",
    full: `Hojin Ryoo is a Lead AI Engineer and Senior Associate at PwC, focused on turning emerging AI capabilities into practical, production-grade software and measurable business impact. At PwC, he leads month-to-month rapid proof-of-concept development across the full software development lifecycle using AI coding agents, evaluates newly procured AI technologies as a first-wave adopter, and facilitates executive and associate workshops including "The Vibe" and PwC's AI Immersion Experience.

Before joining PwC, Hojin spent over four years at General Motors across AI/ML Engineering and Software Engineering roles—earning company-wide top 5% and top 10% engineering recognition. There, he architected an Azure-hosted foundational LLM and RAG developer platform that increased engineering productivity by 80% across 10 POCs, built CatBoost/GNN/MLP surrogate models that cut physics simulation runtime by 95%, modernized cloud CI/CD onto Terraform/Azure, and led Oracle-to-PostgreSQL migrations saving $50K per project.

Hojin earned his Master of Computer Science from the University of Illinois Urbana-Champaign with a 4.00 GPA and his B.S. in Data Sciences from Penn State University.`,
  },
  biosFirstPerson: {
    oneLine:
      "I'm Hojin Ryoo, a Lead AI Engineer at PwC focused on rapid AI product prototyping, agentic coding workflows, and enterprise machine learning systems.",
    short:
      "I'm Hojin Ryoo, a Lead AI Engineer and Senior Associate at PwC, where I serve as a firm-wide AI Subject Matter Expert, build rapid proof-of-concept applications with AI coding agents, and facilitate hands-on AI innovation workshops. Previously at General Motors, I was recognized in the top 5% of engineers company-wide for building an Azure LLM/RAG developer platform and accelerating physics simulations by 95% with ML. I hold an M.C.S. from UIUC (4.00 GPA) and a B.S. in Data Sciences from Penn State.",
    full: `I'm a Lead AI Engineer and Senior Associate at PwC, focused on turning emerging AI capabilities into practical, production-grade software and measurable business impact. At PwC, I lead month-to-month rapid proof-of-concept development across the full software development lifecycle using AI coding agents, evaluate newly procured AI technologies as a first-wave adopter, and facilitate executive and associate workshops including "The Vibe" and PwC's AI Immersion Experience.

Before joining PwC, I spent over four years at General Motors across AI/ML Engineering and Software Engineering roles—earning company-wide top 5% and top 10% engineering recognition. There, I architected an Azure-hosted foundational LLM and RAG developer platform that increased engineering productivity by 80% across 10 POCs, built CatBoost/GNN/MLP surrogate models that cut physics simulation runtime by 95%, modernized cloud CI/CD onto Terraform/Azure, and led Oracle-to-PostgreSQL migrations saving $50K per project.

I earned my Master of Computer Science from the University of Illinois Urbana-Champaign with a 4.00 GPA and my B.S. in Data Sciences from Penn State University.`,
  },
  impactStats: [
    {
      metric: "Top 5%",
      label: "Engineering Impact",
      context: "Recognized company-wide at General Motors (AI/ML & SWE)",
    },
    {
      metric: "80%",
      label: "Productivity Lift",
      context: "Azure LLM & RAG developer platform powering 10 enterprise POCs",
    },
    {
      metric: "95%",
      label: "Faster Simulations",
      context: "MLP, GNN & CatBoost surrogate ML models cutting HPC cost by 20%",
    },
    {
      metric: "4.00",
      label: "UIUC M.C.S. GPA",
      context: "Graduate Computer Science while engineering full-time",
    },
  ] satisfies ImpactStat[],
  enterpriseHighlights: [
    {
      id: "multi-agent-orchestration",
      category: "Multi-Agent Systems · Enterprise Demo",
      title: "Cross-Domain Enterprise Agent Orchestration",
      context: "Executive Leadership Showcase · Concept to Live Demo in 4 Weeks",
      summary:
        "Architected an intelligent routing layer that dispatches natural-language enterprise queries across specialized domain agents (advisory, tax, assurance, and operational tooling) under a single unified interface.",
      outcome:
        "Delivered production-ready multi-agent demo on a one-month timeline for firm-wide executive leadership review.",
      stack: ["Multi-Agent Routing", "Orchestration", "Enterprise AI", "Rapid Prototyping"],
    },
    {
      id: "prompt-upskilling",
      category: "AI Enablement · Applied GenAI",
      title: "Gamified Prompt Engineering & AI Upskilling Platform",
      context: "Internal Workforce Enablement · Rapid Iterative Rollout",
      summary:
        "Built an interactive internal training application that turns prompt engineering into scored challenges with automated model-driven evaluation and instant feedback loops.",
      outcome:
        "Shipped v1 quickly with tight stakeholder feedback loops to help enterprise practitioners build practical AI fluency.",
      stack: ["LLM Evaluation", "Prompt Engineering", "Full-Stack", "AI Upskilling"],
    },
    {
      id: "azure-llm-rag-platform",
      category: "Platform Engineering · Enterprise RAG",
      title: "Self-Service Azure LLM & RAG Developer Platform",
      context: "General Motors · Internal Developer Platform",
      summary:
        "Engineered a shared developer platform on Azure for interacting with foundational LLMs and Retrieval-Augmented Generation workflows, backed by Terraform CI/CD automation.",
      outcome:
        "80% lift in engineering productivity across 10 RAG POCs and 80% faster infrastructure deployments with 50% less downtime.",
      stack: ["Azure", "RAG / LLMs", "Terraform", "CI/CD", "Cloud Architecture"],
    },
    {
      id: "ml-surrogate-physics",
      category: "Applied ML · Scientific Computing",
      title: "ML Surrogate Models for Physics Simulations",
      context: "General Motors · High-Performance Computing Optimization",
      summary:
        "Developed MLP, Graph Neural Network (GNN), and CatBoost surrogate models alongside a Databricks no-code model runner and centralized simulation data profiler.",
      outcome:
        "95% reduction in physics simulation runtime, 20% HPC cost savings, and 2× user engagement on ML models.",
      stack: ["PyTorch / GNN", "CatBoost", "Databricks", "Data Profiling"],
    },
  ] satisfies EnterpriseHighlight[],
  experience: [
    {
      role: "Lead AI Engineer | Senior Associate",
      company: "PwC",
      period: "Aug 2025 – Present",
      summary:
        "Leading rapid AI POC engineering, firm-wide AI SME advisory, and hands-on AI innovation workshops.",
      bullets: [
        "Spearhead rapid, month-to-month development of proof-of-concept (POC) applications, leveraging cutting-edge AI to drive innovation for the firm and its clients.",
        "Serve as a firm-wide Subject Matter Expert (SME) on Artificial Intelligence, advising on AI strategy, industry trends, and practical productivity workflows.",
        "Design, develop, and implement end-to-end systems utilizing AI coding agents across all stages of the software development lifecycle.",
        'Facilitate "The Vibe," an immersive workshop experience for internal teams and external clients demonstrating applied AI productivity and rapid prototyping.',
        "Act as a first-wave adopter and evaluator for newly procured AI technologies, identifying opportunities to transform internal workstreams.",
      ],
      tags: ["AI Coding Agents", "Rapid Prototyping", "Enterprise AI", "Facilitation"],
    },
    {
      role: "AI/ML Engineer",
      company: "General Motors",
      period: "Sep 2023 – Aug 2025",
      summary:
        "Architected Azure LLM/RAG platforms, ML surrogate models for physics simulations, and Terraform cloud pipelines.",
      bullets: [
        "Increased engineering productivity by 80% by engineering a platform for developers to interact with foundational LLM models hosted in Azure, delivering 10 RAG-based LLM POCs.",
        "Reduced deployment durations by 80% by transitioning infrastructure CI/CD pipelines from proprietary IaC to Terraform on Azure, decreasing service downtime by 50%.",
        "Doubled user engagement by building a no-code model runner for ML models deployed on Databricks.",
        "Achieved a 95% reduction in physics simulation runtime using MLP, GNN, and CatBoost models, reducing high-performance compute costs by 20%.",
        "Decreased data sourcing time by 80% and data cleaning dev time by 40% via automated metadata profiling and centralized simulation storage.",
        "Recognized among the top 5% of engineers company-wide for performance and impact.",
      ],
      tags: ["Azure", "RAG / LLMs", "Databricks", "Terraform", "PyTorch / GNN / CatBoost"],
    },
    {
      role: "Software Engineer",
      company: "General Motors",
      period: "May 2021 – Aug 2023",
      summary:
        "Modernized legacy enterprise platforms onto cloud-native microservices, Kubernetes, and PostgreSQL.",
      bullets: [
        "Enhanced application performance by 20% by spearheading Oracle-to-PostgreSQL migrations, reducing database licensing costs by $50,000 per project.",
        "Boosted application performance by 30% through microservices, event-driven architecture, Docker containerization, and Kubernetes orchestration.",
        "Built full-stack enterprise applications using Spring Boot, Quarkus, and Angular to streamline test data entry and validation.",
        "Recognized among the top 10% of engineers company-wide for performance and impact.",
      ],
      tags: ["Spring Boot", "Quarkus", "PostgreSQL", "Docker", "Kubernetes", "Angular"],
    },
  ] satisfies ExperienceItem[],
  education: [
    {
      degree: "Master of Computer Science (M.C.S.)",
      school: "University of Illinois Urbana-Champaign",
      period: "Completed Aug 2023",
      detail: "4.00 / 4.00 GPA · Deep Learning for Healthcare, Machine Learning, Distributed Systems",
    },
    {
      degree: "B.S. in Data Sciences",
      school: "Penn State University",
      period: "Completed May 2021",
      detail: "Applied Machine Learning, Statistical Modeling, Data Visualization",
    },
  ],
  speakingTopics: [
    {
      id: "agentic-sdlc",
      title: "Engineering with AI Coding Agents Across the SDLC",
      audience: "Engineering Leaders, Staff/Senior Engineers, Technical Teams",
      summary:
        "Moving past autocomplete: practical patterns for scoping, context-engineering, verifying, and shipping production-ready systems with AI coding agents.",
      takeaways: [
        "Structuring repos and specs so coding agents produce maintainable architecture",
        "Evaluating newly procured AI developer tools without slowing down delivery",
        "Human-in-the-loop review gates that preserve code quality and velocity",
      ],
    },
    {
      id: "human-centered-ai",
      title: "Human-Centered AI Innovation: Starting with the 'Why'",
      audience: "Associates, Product Teams, Enterprise Stakeholders",
      summary:
        "Combining design thinking with rapid AI prototyping—inspired by facilitating PwC's AI Immersion Experience and Vibe Sessions.",
      takeaways: [
        "Deconstructing real human friction points before writing a single prompt",
        "Turning rough ideas into clickable, working prototypes in hours instead of months",
        "Translating workshop energy into measurable team adoption",
      ],
    },
    {
      id: "enterprise-rag-ml",
      title: "From Notebook to Impact: Enterprise RAG & ML Surrogate Systems",
      audience: "AI/ML Engineers, Cloud Architects, Data Science Teams",
      summary:
        "Lessons from shipping 10+ enterprise RAG POCs on Azure and cutting physics simulation runtime by 95% with GNN/CatBoost surrogate models.",
      takeaways: [
        "Building shared LLM developer platforms that multiply productivity across teams",
        "Pairing Databricks/Terraform automation with self-service ML runners",
        "Measuring real engineering ROI (runtime, compute cost, deployment speed)",
      ],
    },
  ] satisfies SpeakingTopic[],
  eventHighlights: [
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
  pressAssets: [
    {
      title: "Complete Press Kit Bundle (.zip)",
      meta: "ZIP · Resume PDF, High-Res Headshot, Event Photos & Approved Bios (.txt)",
      href: "/assets/press/hojin-ryoo-press-kit.zip",
      filename: "hojin-ryoo-press-kit.zip",
      status: "Available now",
      type: "bundle" as const,
    },
    {
      title: "Resume / CV (PDF)",
      meta: "PDF · Current Engineering Resume & Track Record",
      href: "/assets/press/hojin-ryoo-resume.pdf",
      filename: "hojin-ryoo-resume.pdf",
      status: "Available now",
      type: "resume" as const,
    },
    {
      title: "Press Headshot (Portrait)",
      meta: "JPG · Approved High-Res Studio Headshot",
      href: "/assets/press/hojin-ryoo-headshot.jpg",
      filename: "hojin-ryoo-headshot.jpg",
      status: "Available now",
      type: "headshot" as const,
      preview: "/assets/press/hojin-ryoo-headshot.jpg",
    },
    {
      title: "Event Photo — AI Immersion Experience",
      meta: "PNG · Facilitation & Workshop Action Shot",
      href: "/blog/ai-immersion-experience.png",
      filename: "pwc-ai-immersion-experience.png",
      status: "Available now",
      type: "photo" as const,
      preview: "/blog/ai-immersion-experience.png",
    },
    {
      title: "Event Photo — Cyber Exchange 2025",
      meta: "PNG · Facilitating Live AI Prototyping Session",
      href: "/blog/cyber-exchange-2025.png",
      filename: "pwc-cyber-exchange-2025.png",
      status: "Available now",
      type: "photo" as const,
      preview: "/blog/cyber-exchange-2025.png",
    },
  ],
};
