import { Icons } from "@/components/icons";
import { HomeIcon, Mail } from "lucide-react";

export const DATA = {
  name: "Vivek Sarvaiya",
  initials: "VS",
  jobTitle: "Full-Stack Engineer",
  email: "sarvaiyavivek0309@gmail.com",
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    "https://viveksarvaiya.netlify.app/",
  location: "Surat, India",
  locationLink: "https://www.google.com/maps/place/Surat",
  description:
    "Full-Stack Engineer with 4+ years of experience. I build fast, scalable SaaS products with React, Next.js, Node.js, NestJS and TypeScript.",
  summary:
    "Full-Stack Engineer with 4+ years of experience building SaaS and enterprise applications with React, Next.js, TypeScript, Node.js and NestJS. I have led a team of 4 engineers, cut Time to Interactive from 4.2s to 2.1s on a multi-tenant SaaS product, and reduced initial JavaScript payload by 55% on an AI-powered drone-imagery platform. My strengths are multi-tenant architecture, REST API design, database optimization, frontend performance and AI-assisted development.",
  avatarUrl: "/me.webp",
  avatarOgUrl: "/me.png",
  skills: [
    { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
    { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
    { name: "React.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
    { name: "Redux Toolkit", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg" },
    { name: "Tailwind CSS", icon: "https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg" },
    { name: "Vite", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg" },
    { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
    { name: "NestJS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-original.svg" },
    { name: "Express.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
    { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
    { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
    { name: "Redis", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg" },
    { name: "Prisma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/prisma/prisma-original.svg" },
    { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
    { name: "Azure", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg" },
    { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
    { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
    { name: "Jest", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jest/jest-plain.svg" },
    { name: "Playwright", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/playwright/playwright-original.svg" },
    { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
  ],

  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    {
      href: "https://mail.google.com/mail/?view=cm&fs=1&to=sarvaiyavivek0309@gmail.com",
      icon: Mail,
      label: "Get in Touch",
      target: "_blank",
    },
  ],
  contact: {
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/VivekSarvaiya",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/viveks-323602203",
        icon: Icons.linkedin,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:sarvaiyavivek0309@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },
  education: [
    {
      school: "Jain (Deemed-to-be University)",
      href: "https://www.jainuniversity.ac.in/",
      degree: "Master of Computer Applications (MCA)",
      logoUrl: "/jain_university.webp",
      start: "2023",
      end: "2025",
    },
    {
      school: "Veer Narmad South Gujarat University",
      href: "https://www.vnsgu.ac.in/",
      degree: "Bachelor of Computer Applications (BCA)",
      logoUrl: "/vnsgu.webp",
      start: "2020",
      end: "2023",
    },
  ],
  projects: [
    {
      title: "FlexeApp",
      shortDescription: "Multi-Tenant Enterprise SaaS",
      src: "/projects/flexeapp-1280.webp",
      introduction:
        "A multi-tenant enterprise SaaS application with tenant-isolated data, JWT authentication, granular role-based access control and a JSON-schema form engine.",
      role: "Lead full-stack developer. Architected the multi-tenant MongoDB data layer, built the form engine that cut client onboarding from days to under an hour, reduced repeat API read latency from 320ms to 140ms with Redis caching, and moved report generation to Node.js worker threads to keep APIs responsive at peak load.",
      technologies: ["Next.js", "React", "TypeScript", "Node.js", "Express.js", "MongoDB", "Redis"],
      links: [
        { type: "Website", href: "https://flexeapp.com/", icon: <Icons.globe className="size-3" /> },
      ],
    },
    {
      title: "FinFRDM",
      shortDescription: "Financial-Wellness Platform",
      src: "/projects/finfrdm-1280.webp",
      introduction:
        "A financial-wellness platform serving customers, employers, merchants, HR and internal teams through five domain-specific NestJS services.",
      role: "Lead backend engineer. Built all five services with JWT authentication, role-based access control, audit logs and Swagger docs, containerized with Docker for Azure. Designed multi-level wellness-metric rollups with self-healing caches and immutable monthly snapshots.",
      technologies: ["NestJS", "TypeScript", "MongoDB", "JWT/RBAC", "Swagger", "Docker", "Azure"],
      links: [
        { type: "Website", href: "https://finfrdm.com/", icon: <Icons.globe className="size-3" /> },
      ],
    },
    {
      title: "Humotron",
      shortDescription: "Wearable Health & Commerce Intelligence",
      src: "/projects/humotron-1280.webp",
      introduction:
        "A health and wellness platform that turns wearable and fitness-tracker data into plain-language insights and personalized product recommendations, while keeping raw health data off merchant servers.",
      role: "Backend developer (Node.js). Built pipelines that ingest wearable data, structure it as time-series metrics and pass it to an LLM to surface patterns, such as the time of day blood pressure peaks or afternoon glucose spikes.",
      technologies: ["Node.js", "TypeScript", "REST APIs", "LLM Integration", "Wearable Data"],
      links: [
        { type: "Website", href: "https://humotron.com/in/", icon: <Icons.globe className="size-3" /> },
      ],
    },
    {
      title: "SettleMates",
      shortDescription: "Shared-Expense Manager",
      src: "/projects/settlemates-1280.webp",
      introduction:
        "Split group expenses and settle up with fewer payments. Quick Split works without an account and can be shared by link.",
      role: "Sole developer. Designed a modular domain architecture, a tested expense-splitting engine and a BigInt-based settlement algorithm that produces deterministic payment plans. Built live settlement visualizations, URL-fragment sharing and SEO (server rendering, structured data, sitemap, RSS).",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "Supabase"],
      links: [
        { type: "Website", href: "https://settlemates.vercel.app/", icon: <Icons.globe className="size-3" /> },
        { type: "Source", href: "https://github.com/VivekSarvaiya/settlemates", icon: <Icons.github className="size-3" /> },
      ],
    },
    {
      title: "RapidDox",
      shortDescription: "Desktop Documentation Automation",
      src: "/projects/rappiddox-1280.webp",
      introduction:
        "A desktop app for CLI-based Tableau and Power BI documentation automation, with drag-and-drop uploads, progress tracking and XML previews.",
      role: "Sole developer of the desktop interface. Built it with NW.js, including file uploads, real-time progress and XML previews, cutting documentation task time by 40%.",
      technologies: ["NW.js", "Node.js", "TypeScript", "Commander.js"],
      links: [
        { type: "Website", href: "https://rapidlens.com/", icon: <Icons.globe className="size-3" /> },
      ],
    },
    {
      title: "TheMovieBase",
      shortDescription: "Movie Discovery App",
      src: "/projects/themoviebase-1280.webp",
      introduction:
        "A responsive movie discovery app built on the TMDB API with real-time search, genre and rating filters, and pagination.",
      role: "Sole developer. Built the app with React, Vite, Redux and Tailwind CSS, including a custom debounced search hook that reduced API calls by 70%.",
      technologies: ["React", "Vite", "Redux", "TMDB API", "Tailwind CSS"],
      links: [
        { type: "Website", href: "https://moviebase7.netlify.app/", icon: <Icons.globe className="size-3" /> },
        { type: "Source", href: "https://github.com/VivekSarvaiya/moviebase", icon: <Icons.github className="size-3" /> },
      ],
    },
  ],
  experience: [
    {
      title: "SDE II",
      company: "Codewinglet Private Limited",
      dates: "Apr 2026 – Present",
      location: "India",
      description:
        "Build React and TypeScript features for an AI-powered platform where public contributors use drone imagery and AI tools to support search-and-rescue and disaster-response missions. Cut the initial JavaScript payload by 55% (2.68 MB to 1.2 MB gzipped) through route-level code splitting, lazy loading and state-management optimization. Lead code reviews and design discussions with product, QA and ML teams.",
      image: "/codewinglet.webp",
      links: [],
    },
    {
      title: "Full-Stack Developer (MERN)",
      company: "PixerFect Solutions LLP",
      dates: "May 2024 – Apr 2026",
      location: "India",
      description:
        "Led a team of 4 engineers and architected FlexeApp, a multi-tenant enterprise SaaS product. Reduced Time to Interactive from 4.2s to 2.1s and query latency by 38%. Cut type-related regressions by about 45% with TypeScript, OpenAPI contracts and linting, brought review time from 3 hours to under 90 minutes with AI-assisted CI reviews, and reached 80% test coverage on core modules.",
      image: "/pixerfect.webp",
      links: [],
    },
    {
      title: "MERN Stack Developer",
      company: "Daydreamsoft Infotech LLP",
      dates: "Jul 2022 – May 2024",
      location: "India",
      description:
        "Delivered 60+ reusable, accessible React components from Figma designs, following WCAG and ARIA practices. Integrated 5+ REST services, reducing staging integration bugs by 30%. Made 10K+ row datasets more responsive with list virtualization, memoized selectors, Redux Toolkit and React Query.",
      image: "/dds.webp",
      links: [],
    },
  ],
};
