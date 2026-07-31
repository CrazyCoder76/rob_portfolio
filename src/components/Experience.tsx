import { useState } from "react";
import { experiences } from "../data/portfolio";
import { Section, SectionHeading, Tag } from "./ui";

function ExperienceItem({
  experience,
  isLast,
}: {
  experience: (typeof experiences)[0];
  isLast: boolean;
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <article className="relative flex gap-4 sm:gap-6 md:gap-8">
      <div className="flex flex-col items-center">
        <div
          className="mt-2 h-3 w-3 shrink-0 rounded-full border-2 border-accent bg-card"
          aria-hidden="true"
        />
        {!isLast && (
          <div className="mt-2 w-px flex-1 bg-border" aria-hidden="true" />
        )}
      </div>

      <div className="pb-12 md:pb-16">
        <header>
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 className="text-lg font-semibold text-text-primary">
              {experience.company}
            </h3>
            <span className="text-sm text-text-muted">|</span>
            <p className="text-base font-medium text-text-secondary">
              {experience.role}
            </p>
          </div>
          <p className="mt-1 text-sm text-text-muted">{experience.dates}</p>
        </header>

        <div className="mt-4 rounded-lg border border-border bg-card p-4 shadow-sm sm:p-5 md:p-6">
          <h4 className="text-sm font-semibold uppercase tracking-wider text-accent">
            Flagship Project
          </h4>
          <p className="mt-2 font-medium text-text-primary">
            {experience.projectTitle}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-text-secondary">
            {experience.projectSummary}
          </p>

          <button
            type="button"
            className="mt-4 flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            aria-expanded={isExpanded}
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? "Hide Responsibilities" : "View Responsibilities"}
            <svg
              className={`h-4 w-4 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>

          <div
            className={`overflow-hidden transition-all duration-300 ease-in-out ${
              isExpanded ? "mt-4 max-h-[2000px] opacity-100" : "max-h-0 opacity-0"
            }`}
            aria-hidden={!isExpanded}
          >
            <h5 className="mb-3 text-sm font-semibold text-text-primary">
              Responsibilities
            </h5>
            <ul className="space-y-2" role="list">
              {experience.responsibilities.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-sm leading-relaxed text-text-secondary"
                >
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-text-muted" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 border-t border-border pt-5">
            <h5 className="mb-3 text-sm font-semibold text-text-primary">
              Technology Stack
            </h5>
            <div className="flex flex-wrap gap-2">
              {experience.technologies.map((tech) => (
                <Tag key={tech} label={tech} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function Experience() {
  return (
    <Section id="experience" className="bg-surface">
      <SectionHeading
        id="experience"
        title="Experience"
        subtitle="Professional history with flagship projects and technical contributions."
      />
      <div role="list">
        {experiences.map((exp, index) => (
          <ExperienceItem
            key={`${exp.company}-${exp.dates}`}
            experience={exp}
            isLast={index === experiences.length - 1}
          />
        ))}
      </div>
    </Section>
  );
}
