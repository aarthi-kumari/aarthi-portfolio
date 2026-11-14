import { ProjectSlideCard } from "@/components/section/project-slide-card";
import { SectionLabel } from "@/components/section/section-label";
import { DATA } from "@/data/resume";

function anchorId(title: string) {
  if (title.startsWith("Nodebase")) {
    return "nodebase";
  }
  if (title.startsWith("Invoice")) {
    return "invoice";
  }
  if (title.startsWith("TalkTrack")) {
    return "talktrack";
  }
  return undefined;
}

export default function ProjectsSection() {
  return (
    <section id="selected-work" className="scroll-mt-8 flex flex-col gap-4">
      <SectionLabel>Selected work</SectionLabel>
      <div className="flex flex-col gap-10 md:gap-14">
        {DATA.projects.map((project, index) => (
          <ProjectSlideCard
            key={project.title}
            index={index}
            id={anchorId(project.title)}
            title={project.title}
            href={project.href}
            dates={project.dates}
            description={project.description}
            technologies={project.technologies}
            images={project.images.length > 0 ? project.images : project.image ? [project.image] : []}
          />
        ))}
      </div>
    </section>
  );
}
