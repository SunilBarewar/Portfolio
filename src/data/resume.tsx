import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";

export const MY_EMAIL = "dev.sunilbarewar@gmail.com";
export const RESUME_URL =
  "https://drive.google.com/drive/folders/1jZRLDjkmFVdr57QxmQOYmwOQcM9nP2Qj";

export const DATA = {
  name: "Sunil Barewar",
  initials: "SB",
  url: RESUME_URL,
  location: "",
  locationLink: "",
  role: "Full Stack Engineer",
  description:
    "I build AI-driven products, backend systems and scalable infrastructure, from the UI down to AWS.",
  highlights: [
    { value: "90%", label: "faster API responses after database indexing" },
    { value: "10k/s", label: "requests through a serverless tracking pipeline" },
    { value: "10+", label: "AI agents orchestrated in production" },
    { value: "$600", label: "saved per month in infrastructure cost" },
  ],
  summary: `
I'm a full stack engineer who enjoys building **AI-driven products**, **backend systems**, and **scalable infrastructure**.

I work across the entire stack from building user interfaces to designing **backend** services, integrating **LLMs**, deploying applications to the cloud, and improving system **performance**.

I enjoy solving engineering problems, whether it's designing backend systems, optimizing databases, automating deployments, or building reliable software that scales.
  `,
  avatarUrl: "/profile-photo.jpg",
  skills: [
    {
      title: "Languages",
      items: ["TypeScript", "JavaScript", "HTML", "CSS"],
    },
    {
      title: "Frontend",
      items: [
        "React.js",
        "Next.js",
        "Tailwind CSS",
        "Redux",
        "React Router",
        "Shadcn UI",
        "React Native",
      ],
    },
    {
      title: "Backend",
      items: ["Node.js", "NestJS", "Prisma", "Express.js", "GraphQL", "Kafka"],
    },
    {
      title: "Databases",
      items: ["PostgreSQL", "MongoDB", "Redis"],
    },
    {
      title: "AWS",
      items: ["EC2", "S3", "Lambda", "SQS", "API Gateway", "EventBridge"],
    },
    {
      title: "DevOps",
      items: ["Docker", "CI/CD (GitHub Actions)", "Git", "GitHub", "SST"],
    },
    {
      title: "AI",
      items: ["RAG", "Agents SDK", "Prompt Engineering", "Langchain"],
    },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    // { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: MY_EMAIL,
    tel: "+917030567706",
    social: {
      Resume: {
        name: "Resume",
        url: RESUME_URL,
        icon: NotebookIcon,
        navbar: true,
      },
      GitHub: {
        name: "GitHub",
        url: "https://github.com/SunilBarewar",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/sunil-barewar/",
        icon: Icons.linkedin,
        navbar: true,
      },
      // X: {
      //   name: "X",
      //   url: "https://dub.sh/dillion-twitter",
      //   icon: Icons.x,

      //   navbar: true,
      // },
      // Youtube: {
      //   name: "Youtube",
      //   url: "https://dub.sh/dillion-youtube",
      //   icon: Icons.youtube,
      //   navbar: true,
      // },
      email: {
        name: "Send Email",
        url: `mailto:${MY_EMAIL}`,
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "Byldd",
      href: "https://byldd.com",
      location: "New York, NY (Remote)",
      title: "Full Stack Engineer",
      badges: [],
      logoUrl: "/byldd-icon.ico",
      start: "August 2025",
      end: "Present",
      description:
        "Byldd is a product studio that helps founders build and launch their MVPs. I was responsible for building and maintaining the backend and frontend infrastructure for various startups and the company's internal boilerplate.",
      achievements: [
        "- Contributed to the **Virtual Concierge** module to coordinate **AI-assisted** end-to-end event planning and booking between hosts and venues via email and in-app messaging",
        "- Built an AI chat system with **Retrieval-Augmented Generation (RAG)** and real-time streaming, enabling context-aware document interactions with highly responsive performance.",
        "- Contributed to the inbound email pipeline using **SES, SNS, Lambda** and orchestrated **5+ AI agents** in a structured pipeline to parse, analyze, and respond to venue emails with human escalation when needed",
        "- Developed end-to-end payment pipelines using **Stripe Connect & Checkout**, automating complex marketplace splits, platform fees, and refund processing.",
        "- Designed and developed the development of the company-wide **Backend and Frontend Boilerplate**, defining the architectural patterns and best practices adopted across all new client projects and reducing the development time by 15%",
        "- Designed a scalable referral and rewards system with automated invite loops, driving a **10% increase** in organic user acquisition.",
        "- Deployed and managed the servers of the projects on **AWS**, including  ECS, S3, Lambda, EC2",
      ],
    },

    {
      company: "Sharpener Tech",
      href: "https://sharpener.tech",
      badges: [],
      location: "Bangalore",
      title: "Software Development Engineer",
      logoUrl: "/sharpenerLogo.webp",
      start: "August 2024",
      end: "July 2025",
      description:
        "Sharpener is an Ed-Tech company that provides a platform for students to learn and prepare for software engineering interviews.",
      achievements: [
        "- **Indexed** the entire database, reducing API response time by **90%** and improving overall system performance and saved **$600 per month**.",
        "- Designed and implemented a data tracking system using AWS API Gateway, AWS Lambda, and SQS, capable of handling upto **10,000** requests per second.",
        "- Developed an **AI-powered Code Assistant** feature that helps users understand and resolve issues in their code using Google Gemini and OpenAI.",
        "- Revamped the **Task Page UI/UX**, reducing page load time by **45%** and increasing user retention by 10%.",
        "- Led the migration of all servers from OVH Cloud to Microsoft Azure, enhancing reliability and scalability.",
        "- Designed and implemented a flexible layout system for both web and mobile dashboards, allowing admins to set layout for user based on conditions.",
        "- Developed both frontend and backend for a comprehensive referral program, increasing referral-based sign-ups by 5% within the first 3 months.",
        "- Developed and deployed a fully customizable portfolio generator on Snapit.",
      ],
    },
    {
      company: "Sharpener Tech",
      badges: [],
      href: "https://sharpener.tech",
      location: "Remote",
      title: "Software Development Intern",
      logoUrl: "/sharpenerLogo.webp",
      start: "January 2024",
      end: "July 2024",
      description: "",
      achievements: [
        "- Redesigned and developed landing pages for Snapit and Evalit using Next.js and React.js, improving page speed by 40%.",
        "- Integrated Google Calendar and Google Meet APIs, enabling seamless meeting scheduling automation, reducing manual scheduling time.",
        "- Redesigned the entire mobile dashboard using Tailwind CSS, reducing first contentful paint (FCP) time by 35% and improving mobile user engagement.",
        "- Implemented Sceyt Chat into the web app, enabling group chats and direct messaging with mentors.",
        "- Refactored the Assignments and Task backend structure, introducing a section-based structure to improve the user learning experience and engagement.",
      ],
    },
    {
      company: "Cling Multi Solutions",
      badges: [],
      href: "https://drive.google.com/file/d/1zoNmPWrEPGh9WM2Zdsrc_o6C85Rk0F_0/view?usp=sharing",
      location: "Remote",
      title: "Software Development Intern",
      logoUrl: "/cling.jpg",
      start: "December 2022",
      end: "March 2023",
      description: "",
      achievements: [
        "- Worked with MERN stack technologies.",
        "- Developed REST APIs for backend services.",
        "- Participated in team meetings and provided status updates on project progress.",
        "- Developed websites using React.js & Next.js.",
      ],
    },
  ],
  education: [
    {
      school: "Sharpener",
      href: "https://sharpener.tech",
      degree: "MERN Stack Training",
      logoUrl: "/sharpenerLogo.webp",
      start: "Aug 2023",
      end: "Dec 2024",
    },
    {
      school: "Rashtrasant Tukadoji Maharaj Nagpur University",
      href: "https://nagpuruniversity.ac.in/",
      degree: "Bachelor of Science in Computer Science",
      logoUrl: "/rtmnu-logo.png",
      start: "Aug 2020",
      end: "May 2023",
    },
    {
      school: "Dhote Bandhu Science College, Gondiya",
      href: "https://www.dbscience.org/",
      degree: "Higher Secondary",
      logoUrl: "/db.png",
      start: "June 2018",
      end: "Feb 2020",
    },
  ],
  projects: [
    {
      title: "HookRelay",
      image: "/projects/hookrelay.png",
      subtitle: "Reliable webhook delivery infrastructure",
      href: "https://github.com/SunilBarewar/HookRelay",
      description:
        "A multi-tenant webhook delivery platform that lets applications register endpoints, publish events, and reliably deliver webhooks to external services. Focused on the hard parts of reliable delivery: **asynchronous processing**, **HMAC request signing**, **retries with exponential backoff**, and **Dead Letter Queue** handling.",
      technologies: ["Node.js", "TypeScript", "Fastify"],
      links: [
        {
          type: "Source",
          href: "https://github.com/SunilBarewar/HookRelay",
          icon: <Icons.github className="size-3" />,
        },
      ],
    },
    {
      title: "Flagkit",
      image: "/projects/flagkit.png",
      subtitle: "Feature flag management infrastructure",
      href: "https://github.com/SunilBarewar/flagkit",
      description:
        "A feature flag platform that lets applications manage and evaluate flags dynamically, without redeploying. Built for **low-latency evaluation** with **multi-level caching** (in-memory LRU in front of Redis), plus **API-key authentication** and cache tuning to cut unnecessary backend lookups.",
      technologies: ["Node.js", "TypeScript", "Redis"],
      links: [
        {
          type: "Source",
          href: "https://github.com/SunilBarewar/flagkit",
          icon: <Icons.github className="size-3" />,
        },
      ],
    },
    {
      title: "Ingestly",
      image: "/projects/ingestly.png",
      subtitle: "High-throughput event analytics platform",
      href: "https://github.com/SunilBarewar/Ingestly",
      description:
        "An event analytics pipeline built for volume. A **Fastify API ingests events into Kafka**, a worker **batches them into ClickHouse**, and a React dashboard shows **live stats**. Organized as a TypeScript monorepo with Postgres, Zod validation and Docker.",
      technologies: [
        "TypeScript",
        "Fastify",
        "Kafka",
        "ClickHouse",
        "PostgreSQL",
        "React",
        "Zod",
        "Docker",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/SunilBarewar/Ingestly",
          icon: <Icons.github className="size-3" />,
        },
      ],
    },
    {
      title: "VidStack",
      image: "/projects/vidstack.png",
      subtitle: "Video processing and streaming infrastructure",
      href: "https://github.com/SunilBarewar/Vidstack",
      description:
        "A video platform that handles uploads, asynchronous transcoding and adaptive streaming. An **async pipeline of FFmpeg workers** transcodes uploads into **HLS**, enabling segmented delivery and secure playback through a **CDN**.",
      technologies: ["Node.js", "TypeScript", "FFmpeg", "AWS S3", "HLS", "CDN"],
      links: [
        {
          type: "Source",
          href: "https://github.com/SunilBarewar/Vidstack",
          icon: <Icons.github className="size-3" />,
        },
      ],
    },

  ],
} as const;
