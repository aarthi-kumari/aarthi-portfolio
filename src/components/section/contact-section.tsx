import { ContactForm } from "@/components/section/contact-form";
import { SectionLabel } from "@/components/section/section-label";
import { DATA } from "@/data/resume";

export default function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-8 flex flex-col gap-4">
      <SectionLabel>Get in touch</SectionLabel>
      <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground">
        Open to internships/Full-time, collaborations, and interesting
        engineering problems. I usually reply within a day or two.
      </p>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
        <a
          href={`mailto:${DATA.contact.email}`}
          className="underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {DATA.contact.email}
        </a>
        <a
          href={DATA.contact.social.LinkedIn.url}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          LinkedIn
        </a>
      </div>
      <ContactForm email={DATA.contact.email} />
    </section>
  );
}
