import { skillCategories } from "../data/portfolio";
import { Section, SectionHeading, Tag } from "./ui";

export function Skills() {
  return (
    <Section id="skills" className="bg-surface">
      <SectionHeading
        id="skills"
        title="Skills"
        subtitle="Technical competencies organized by domain."
      />
      <div className="grid gap-4 sm:gap-6 md:grid-cols-2 md:gap-8">
        {skillCategories.map((category) => (
          <div
            key={category.name}
            className="rounded-lg border border-border bg-card p-5 shadow-sm sm:p-6"
          >
            <h3 className="mb-4 text-sm font-semibold text-text-primary sm:text-base">
              {category.name}
            </h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <Tag key={skill} label={skill} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
