import { SectionLabel } from "@/components/section/section-label";
import { DATA } from "@/data/resume";
import Markdown from "react-markdown";

export default function WorkSection() {
  return (
    <section id="experience" className="scroll-mt-8 flex flex-col gap-5">
      <SectionLabel>Work</SectionLabel>
      <div className="flex flex-col gap-8">
        {DATA.work.map((work) => (
          <article key={work.company} className="flex flex-col gap-3">
            <div className="flex items-start justify-between gap-4">
              <div className="flex min-w-0 items-center gap-3">
                {work.logoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={work.logoUrl}
                    alt=""
                    className="size-10 shrink-0 rounded-full border object-contain p-1"
                  />
                ) : (
                  <div className="size-10 shrink-0 rounded-full border bg-muted" />
                )}
                <div className="min-w-0">
                  {work.href ? (
                    <a
                      href={work.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold tracking-tight underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {work.company}
                    </a>
                  ) : (
                    <p className="font-semibold tracking-tight">{work.company}</p>
                  )}
                  <p className="text-sm text-muted-foreground">{work.title}</p>
                </div>
              </div>
              <p className="shrink-0 pt-1 text-xs tabular-nums text-muted-foreground">
                {work.start} – {work.end}
              </p>
            </div>
            <div className="prose prose-sm max-w-none pl-13 text-muted-foreground dark:prose-invert">
              <Markdown>{work.description}</Markdown>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
