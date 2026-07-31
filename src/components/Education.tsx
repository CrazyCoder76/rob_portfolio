import { education } from "../data/portfolio";
import { Section, SectionHeading } from "./ui";

export function Education() {
  return (
    <Section id="education" className="bg-page">
      <SectionHeading
        id="education"
        title="Education"
        subtitle="Academic background."
      />
      <div className="max-w-2xl rounded-lg border border-border bg-card p-5 shadow-sm sm:p-6 md:p-8">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h3 className="text-base font-semibold text-text-primary sm:text-lg">
            {education.institution}
          </h3>
          <p className="text-sm text-text-muted">{education.dates}</p>
        </div>
        <p className="mt-2 text-sm font-medium text-text-secondary sm:text-base">
          {education.degree}
        </p>
        <p className="mt-1 text-sm text-text-secondary">{education.field}</p>
      </div>
    </Section>
  );
}
