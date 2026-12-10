import React from "react";
import { Icons } from "@/components/icons";
import { FileTextIcon, HomeIcon, NotebookIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Javascript } from "@/components/ui/svgs/javascript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { Java } from "@/components/ui/svgs/java";
import { Prisma } from "@/components/ui/svgs/prisma";
import { Firebase } from "@/components/ui/svgs/firebase";

export const DATA = {
  name: "Aarthi Kumari",
  initials: "AK",
  url: "https://your-portfolio.vercel.app",
  location: "Hyderabad, India",
  locationLink: "https://maps.google.com/?q=Hyderabad",
  description:
    "Final-year Computer Science (AI & ML) student. I build backend systems, developer tools and AI apps, and I contribute to open source.",

  summary:
    `I work mostly in Java, Python and TypeScript, and most of what I build is backend-heavy with AI somewhere in the middle.

I built Nodebase, a workflow automation SaaS where each run executes as background jobs so one failed step doesn't take down the whole run. I built TalkTrack, a meeting assistant that transcribes the call and writes decisions and action items while people are still talking. I also built an invoicing platform around India's GST and e-invoice (IRN) rules. I designed and built all three end to end on my own. I'm also an active contributor to Linea, an open-source platform for running AI agents.

I'm most interested in work where AI meets developer tooling, and I'm looking for Software Development, Full-Stack and AI/ML internships or entry-level roles.`,

  avatarUrl: "/Aarthi_photo.jpeg",
  resumeUrl: "/AarthiKumari-Resumee.pdf",

  skills: [
    { name: "Java", icon: Java },
    { name: "Python", icon: Python },
    { name: "TypeScript", icon: Typescript },
    { name: "JavaScript", icon: Javascript },
    { name: "React", icon: ReactLight },
    { name: "React Native", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "Node.js/Express", icon: Nodejs },
    { name: "FastAPI", icon: Python },
    { name: "Prisma", icon: Prisma },
    { name: "PostgreSQL", icon: Postgresql },
    { name: "Firebase", icon: Firebase },
    { name: "Google Maps API", icon: Nodejs },
    { name: "Recharts", icon: ReactLight },
    { name: "REST APIs", icon: Nodejs },
    { name: "scikit-learn", icon: Python },
    { name: "Composio", icon: Python },
    { name: "Docker", icon: Docker },
  ],

  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
    {
      href: "/AarthiKumari-Resumee.pdf",
      icon: FileTextIcon,
      label: "Resume",
      download: true,
    },
  ],

  contact: {
    email: "aarthik584@gmail.com",
    tel: "+91-6301002145",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/aarthi-kumari",
        icon: Icons.github,
        navbar: true,
      },

      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/aarthi9984",
        icon: Icons.linkedin,
        navbar: true,
      },

      email: {
        name: "Send Email",
        url: "mailto:aarthik584@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Linea",
      href: "https://getlinea.app/",
      badges: [],
      location: "Remote",
      title: "AI Software Engineer Intern",
      logoUrl: "/linea-logo.png",
      start: "Feb 2026",
      end: "May 2026",
      description:
        "- Built core features for Linea, an open-source AI agent platform, spanning the orchestration layer, frontend application, and internal proxy services handling multi-service request routing.\n- Designed and implemented agent execution pipelines that coordinate multiple asynchronous steps, addressing ambiguous, broadly-defined product requirements with limited existing specs.\n- Developed frontend modules enabling users to configure, manage, and interact with distributed AI agent workflows end-to-end.",
    },
  ],

  education: [
    {
      school: "CMR Engineering College",
      href: "",
      degree: "B.Tech in Computer Science (AI & ML)",
      logoUrl: "/collegelogo.png",
      start: "2023",
      end: "2027",
    },
  ],

  projects: [
    {
      title: "Nodebase - AI Workflow Automation SaaS",
      href: "https://github.com/aarthi-kumari/nodebase",
      dates: "2026",
      active: true,
      description:
        "A full-stack AI workflow automation SaaS that lets users visually build, connect, and automate multi-step workflows powered by AI nodes, with billing and background job processing.",
      technologies: [
        "Next.js 15",
        "tRPC",
        "Prisma",
        "PostgreSQL",
        "Vercel AI SDK",
        "Inngest",
        "better-auth",
        "Polar",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/aarthi-kumari/nodebase",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/nodebase-1.png",
      images: [
        "/projects/nodebase-1.png",
        "/projects/nodebase-2.png",
        "/projects/nodebase-3.png",
        "/projects/nodebase-4.png",
      ],
      video: "",
    },
    {
      title: "Invoice Management System",
      href: "https://github.com/aarthi-kumari/linea-app",
      dates: "2025",
      active: true,
      description:
        "An AI-powered invoicing platform built for GST-compliant e-invoice workflows. Supports natural language interaction for invoice generation, client management, and IRN lifecycle tracking — backed by a normalized relational schema and REST APIs.",
      technologies: [
        "Next.js",
        "Prisma",
        "PostgreSQL",
        "REST APIs",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/aarthi-kumari/linea-app",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/invoice-1.png",
      images: [
        "/projects/invoice-1.png",
        "/projects/invoice-2.png",
        "/projects/invoice-3.png",
        "/projects/invoice-4.png",
        "/projects/invoice-5.png",
      ],
      video: "",
    },
    {
      title: "TalkTrack - AI Meeting Assistant",
      href: "https://github.com/aarthi-kumari/TalkTrack",
      dates: "2026",
      active: true,
      description:
        "A real-time AI meeting assistant that transcribes live calls, generates summaries, and surfaces action items — powered by voice AI and WebSocket-based streaming.",
      technologies: [
        "Next.js 14",
        "Clerk",
        "LiveKit",
        "Gemini",
        "Deepgram",
        "ElevenLabs",
        "Socket.IO",
        "PostgreSQL",
        "Prisma",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/aarthi-kumari/TalkTrack",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/talktrack-1.png",
      images: [
        "/projects/talktrack-1.png",
        "/projects/talktrack-2.png",
        "/projects/talktrack-3.png",
        "/projects/talktrack-4.png",
      ],
      video: "",
    },
  ],

  hackathons: [] as Array<{
    title: string;
    dates: string;
    location: string;
    image?: string;
    links?: Array<{
      type: string;
      title: string;
      href: string;
      icon?: React.ReactNode;
    }>;
    description?: string;
  }>,

} as const;
