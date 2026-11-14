import BlogPreview from "@/components/section/blog-preview";
import ContactSection from "@/components/section/contact-section";
import HeroSection from "@/components/section/hero-section";
import ProjectsSection from "@/components/section/projects-section";
import { SectionLabel } from "@/components/section/section-label";
import WorkSection from "@/components/section/work-section";
import { DATA } from "@/data/resume";
import { ArrowUpRight } from "lucide-react";

export default function Page() {
  const year = new Date().getFullYear();

  return (
    <main className="flex flex-col gap-20 md:gap-24">
      <HeroSection />

      <section id="about" className="scroll-mt-8 flex flex-col gap-4">
        <SectionLabel>About</SectionLabel>
        <div className="flex max-w-2xl flex-col gap-4 text-pretty leading-relaxed text-muted-foreground">
          {DATA.summary.split(/\n\n+/).map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>
      </section>

      <ProjectsSection />
      <WorkSection />

      <section id="education" className="scroll-mt-8 flex flex-col gap-5">
        <SectionLabel>Education</SectionLabel>
        <div className="flex flex-col gap-6">
          {DATA.education.map((education) => {
            const row = (
              <>
                <div className="flex min-w-0 items-center gap-3">
                  {education.logoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={education.logoUrl}
                      alt=""
                      className="size-10 shrink-0 rounded-full border object-contain p-1"
                    />
                  ) : (
                    <div className="size-10 shrink-0 rounded-full border bg-muted" />
                  )}
                  <div className="min-w-0">
                    <p className="flex items-center gap-1.5 font-semibold tracking-tight">
                      {education.school}
                      {education.href ? (
                        <ArrowUpRight className="size-3.5 text-muted-foreground" aria-hidden />
                      ) : null}
                    </p>
                    <p className="text-sm text-muted-foreground">{education.degree}</p>
                  </div>
                </div>
                <p className="shrink-0 text-xs tabular-nums text-muted-foreground">
                  {education.start} – {education.end}
                </p>
              </>
            );

            if (education.href) {
              return (
                <a
                  key={education.school}
                  href={education.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start justify-between gap-4 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {row}
                </a>
              );
            }

            return (
              <div key={education.school} className="flex items-start justify-between gap-4">
                {row}
              </div>
            );
          })}
        </div>
      </section>

      <section id="skills" className="scroll-mt-8 flex flex-col gap-4">
        <SectionLabel>Skills</SectionLabel>
        <ul className="flex flex-wrap gap-2">
          {DATA.skills.map((skill) => (
            <li
              key={skill.name}
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground"
            >
              {skill.icon ? <skill.icon className="size-3.5" /> : null}
              <span>{skill.name}</span>
            </li>
          ))}
        </ul>
      </section>

      <BlogPreview />
      <ContactSection />

      <footer className="flex items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground">
        <p>
          © {year} / {DATA.name}
        </p>
        <p>{DATA.location}</p>
      </footer>
    </main>
  );
}
