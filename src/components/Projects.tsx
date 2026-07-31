import { useState } from "react";
import { projects } from "../data/portfolio";
import type { Project } from "../data/portfolio";
import { ProjectDetail } from "./ProjectDetail";
import { Section, SectionHeading, Tag } from "./ui";

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <>
      <Section id="projects" className="bg-page">
        <SectionHeading
          id="projects"
          title="Featured Projects"
          subtitle="Production systems and platforms with measurable engineering impact."
        />
        <div className="grid gap-6 md:grid-cols-2" role="list">
          {projects.map((project) => (
            <article
              key={project.id}
              className="flex flex-col rounded-lg border border-border bg-card p-5 shadow-sm transition-shadow duration-200 hover:shadow-md sm:p-6"
              role="listitem"
            >
              <p className="text-sm font-medium text-accent">{project.company}</p>
              <h3 className="mt-2 text-lg font-semibold text-text-primary">
                {project.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-text-secondary">
                {project.summary}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.slice(0, 5).map((tech) => (
                  <Tag key={tech} label={tech} />
                ))}
                {project.technologies.length > 5 && (
                  <span className="inline-flex items-center px-2 text-xs text-text-muted">
                    +{project.technologies.length - 5} more
                  </span>
                )}
              </div>
              <button
                type="button"
                className="mt-6 inline-flex w-fit items-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-medium text-text-primary transition-all duration-200 hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                onClick={() => setSelectedProject(project)}
              >
                View Details
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </article>
          ))}
        </div>
      </Section>

      {selectedProject && (
        <ProjectDetail
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  );
}
