"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";

type Spotlight = {
  id: string;
  label: string;
  meta: string;
  summary: string;
  href: string;
  external: boolean;
  action: string;
  pageHref: string;
  pageLabel: string;
};

const spotlights: Spotlight[] = [
  {
    id: "linea",
    label: "Linea",
    meta: `${DATA.work[0].title} · ${DATA.work[0].start} – ${DATA.work[0].end}`,
    summary:
      "Agent workflows across the orchestration layer, the product UI, and internal request routing.",
    href: DATA.work[0].href,
    external: true,
    action: "Open Linea",
    pageHref: "#experience",
    pageLabel: "Role details",
  },
  {
    id: "nodebase",
    label: "Nodebase",
    meta: "2026 · built solo",
    summary:
      "A visual SaaS for multi-step AI workflows, with auth, billing, and background jobs.",
    href: "https://github.com/aarthi-kumari/nodebase",
    external: true,
    action: "View source",
    pageHref: "#nodebase",
    pageLabel: "See it below",
  },
  {
    id: "invoice",
    label: "Invoices",
    meta: "2025 · GST / IRN",
    summary:
      "Natural-language invoicing with client records, IRN states, and a normalized schema.",
    href: "https://github.com/aarthi-kumari/linea-app",
    external: true,
    action: "View source",
    pageHref: "#invoice",
    pageLabel: "See it below",
  },
  {
    id: "talktrack",
    label: "TalkTrack",
    meta: "2026 · live meetings",
    summary:
      "Transcribes calls as they happen, then writes the summary and action items.",
    href: "https://github.com/aarthi-kumari/TalkTrack",
    external: true,
    action: "View source",
    pageHref: "#talktrack",
    pageLabel: "See it below",
  },
];

function linkProps(external: boolean) {
  if (!external) {
    return {};
  }
  return { target: "_blank", rel: "noopener noreferrer" } as const;
}

export default function HeroSection() {
  const github = DATA.contact.social.GitHub;
  const linkedin = DATA.contact.social.LinkedIn;
  const [active, setActive] = useState(0);
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const current = spotlights[active] ?? spotlights[0];

  function selectTab(index: number) {
    setActive(index);
    tabsRef.current[index]?.focus();
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      const direction = event.key === "ArrowRight" ? 1 : -1;
      const next = (index + direction + spotlights.length) % spotlights.length;
      selectTab(next);
      return;
    }
    if (event.key === "Home") {
      event.preventDefault();
      selectTab(0);
      return;
    }
    if (event.key === "End") {
      event.preventDefault();
      selectTab(spotlights.length - 1);
    }
  }

  return (
    <section id="top" className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_26rem] lg:gap-14">
      <div className="flex flex-col items-start">
        <div className="mb-5 flex items-center gap-2.5">
          <Avatar className="size-9 border">
            <AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
            <AvatarFallback>{DATA.initials}</AvatarFallback>
          </Avatar>
          <p className="text-sm font-medium tracking-tight">{DATA.name}</p>
        </div>

        <a
          href="#contact"
          className="mb-5 inline-flex rounded-full border border-blue-500/25 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-700 transition-colors hover:bg-blue-500/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:text-blue-300"
        >
          Open to internships/Full-time
        </a>

        <h1 className="max-w-xl text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          AI / full-stack developer
        </h1>
        <p className="mt-4 max-w-md text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          Building LLM agents, workflow automation, and real-time AI apps.
          Final-year B.Tech (AI & ML) student, Hyderabad.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          <a
            href={`mailto:${DATA.contact.email}`}
            className="inline-flex items-center gap-2 rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Get in touch
          </a>
          <a
            href="#selected-work"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            View work
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <a
            href={DATA.resumeUrl}
            download="AARTHI_RESUME.pdf"
            className="underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Resume
          </a>
          <a
            href={github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            GitHub
          </a>
          <a
            href={linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            LinkedIn
          </a>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-3 shadow-sm">
        <div role="tablist" aria-label="Selected work" className="grid grid-cols-4 gap-1">
          {spotlights.map((item, index) => {
            const selected = index === active;
            return (
              <button
                key={item.id}
                ref={(node) => {
                  tabsRef.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`hero-tab-${item.id}`}
                aria-selected={selected}
                aria-controls="hero-spotlight"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(index)}
                onKeyDown={(event) => onTabKeyDown(event, index)}
                className={cn(
                  "rounded-lg px-1 py-1.5 text-center text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  selected
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id="hero-spotlight"
          aria-labelledby={`hero-tab-${current.id}`}
          className="flex flex-col gap-3 px-1 pt-4 pb-1"
        >
          <div>
            <p className="text-base font-semibold tracking-tight">{current.label}</p>
            <p className="mt-1 text-xs text-muted-foreground">{current.meta}</p>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{current.summary}</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1">
            <a
              href={current.href}
              {...linkProps(current.external)}
              className="inline-flex items-center gap-1 text-sm font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {current.action}
              <ArrowUpRight className="size-3.5" aria-hidden />
            </a>
            <a
              href={current.pageHref}
              className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {current.pageLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
