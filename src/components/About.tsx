import { aboutContent } from "../data/portfolio";
import { ContactEmail } from "./ContactEmail";
import { Section, SectionHeading } from "./ui";

export function About() {
  return (
    <Section id="about" className="bg-page">
      <SectionHeading
        id="about"
        title="About"
        subtitle="Executive overview of technical focus and professional background."
      />
      <div className="grid gap-8 lg:grid-cols-3 lg:gap-12">
        <div className="lg:col-span-2">
          {aboutContent.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="mb-4 text-sm leading-relaxed text-text-secondary last:mb-0 sm:text-base"
            >
              {paragraph}
            </p>
          ))}
          <ContactEmail className="mt-8" />
        </div>
        <aside className="rounded-lg border border-border bg-surface p-5 shadow-sm sm:p-6">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-text-primary">
            Core Focus Areas
          </h3>
          <ul className="space-y-3" role="list">
            {aboutContent.focusAreas.map((area) => (
              <li
                key={area}
                className="flex items-start gap-3 text-sm text-text-secondary"
              >
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  aria-hidden="true"
                />
                {area}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </Section>
  );
}
