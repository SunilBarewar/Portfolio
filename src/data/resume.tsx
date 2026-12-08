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
      title: "Cook Hub",
      href: "https://cook-io-react.vercel.app/",
      dates: "June 2023 - August 2023",
      active: true,
      description:
        "Cook Hub is a recipe exploring application built with React.js and Typescript. It allows users to search for recipes, view details, and save their favorite recipes. The application uses the Edamam API to fetch recipe data and provides a clean and modern user interface.",
      technologies: [
        "React.js",
        "Typescript",
        "Context API",
        "HTML",
        "CSS",
        "JavaScript",
      ],
      links: [
        {
          type: "Website",
          href: "https://cook-io-react.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/SunilBarewar/cook-io-react",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/project_cookhub.png",
      video: "",
    },
    {
      title: "Movie Flix",
      href: "https://movieflix2.netlify.app/",
      dates: "April 2023 - May 2023",
      active: true,
      description:
        "Movie Flix is a movie discovery application built with Pure HTML, CSS and Javascript. It allows users to search there favorite movies and explore the statics of movie",
      technologies: ["HTML", "CSS", "JavaScript"],
      links: [
        {
          type: "Website",
          href: "https://movieflix2.netlify.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/SunilBarewar/Tvflix",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/project_movieflix.png",
      video: "",
    },
    {
      title: "Exclusive",
      href: "https://e-commerce-frontend-iota-nine.vercel.app/",
      dates: "Nov 2023 - Dec 2023",
      active: true,
      description:
        "Exclusive is a e-commerce application with the features of a modern online store. It allows users to browse products, add them to their cart, and securely checkout using Stripe. The application is built with a focus on performance and user experience.",
      technologies: [
        "React.js",
        "Node.js",
        "Express.js",
        "Chakra UI",
        "Typescript",
        "MongoDB",
        "TailwindCSS",
        "Stripe",
      ],
      links: [
        {
          type: "Website",
          href: "https://e-commerce-frontend-iota-nine.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/SunilBarewar?tab=repositories&q=ecommerce&type=&language=&sort=",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/project_ecom.png",
      video: "",
    },
    {
      title: "PixStock",
      href: "https://picsstock.netlify.app/",
      dates: "Jan 2023 - Feb 2024",
      active: true,
      description:
        "PixStock is a Platform to explore and find high quality videos and photos.",
      technologies: ["HTML", "CSS", "JavaScript"],
      links: [
        {
          type: "Website",
          href: "https://picsstock.netlify.app/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/project_picstock.png",
      video: "",
    },
  ],
} as const;
