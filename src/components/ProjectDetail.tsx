import { useEffect, type ReactNode } from "react";
import type { Project } from "../data/portfolio";
import { Tag } from "./ui";

interface ProjectDetailProps {
  project: Project;
  onClose: () => void;
}

function DetailSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="mb-8 last:mb-0">
      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-text-primary">
        {title}
      </h3>
      <div className="text-sm leading-relaxed text-text-secondary">{children}</div>
    </div>
  );
}

export function ProjectDetail({ project, onClose }: ProjectDetailProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/30 animate-fade-in"
        aria-label="Close project details"
        onClick={onClose}
      />

      <div className="relative flex h-full w-full max-w-none flex-col bg-card shadow-lg animate-slide-in-right sm:max-w-2xl md:max-w-3xl">
        <header className="flex shrink-0 items-start justify-between border-b border-border px-4 py-4 sm:px-6 sm:py-5 md:px-8">
          <div className="pr-4">
            <p className="text-sm font-medium text-accent">{project.company}</p>
            <h2
              id="project-detail-title"
              className="mt-1 text-xl font-semibold text-text-primary md:text-2xl"
            >
              {project.title}
            </h2>
          </div>
          <button
            type="button"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border transition-colors hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            aria-label="Close"
            onClick={onClose}
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6 sm:py-6 md:px-8 md:py-8">
          <DetailSection title="Executive Summary">
            <p>{project.executiveSummary}</p>
          </DetailSection>

          <DetailSection title="Business Problem">
            <p>{project.businessProblem}</p>
          </DetailSection>

          <DetailSection title="Solution">
            <p>{project.solution}</p>
          </DetailSection>

          <DetailSection title="Architecture Overview">
            <p>{project.architectureOverview}</p>
            <div
              className="mt-4 rounded-lg border border-dashed border-border bg-surface p-6 text-center text-sm text-text-muted"
              aria-label="Architecture diagram placeholder"
            >
              Architecture diagram placeholder — ready for future diagrams
            </div>
          </DetailSection>

          <DetailSection title="Key Responsibilities">
            <ul className="space-y-2" role="list">
              {project.keyResponsibilities.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-text-muted" />
                  {item}
                </li>
              ))}
            </ul>
          </DetailSection>

          <DetailSection title="Technology Stack">
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <Tag key={tech} label={tech} />
              ))}
            </div>
          </DetailSection>

          <DetailSection title="Engineering Challenges">
            <ul className="space-y-2" role="list">
              {project.engineeringChallenges.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-text-muted" />
                  {item}
                </li>
              ))}
            </ul>
          </DetailSection>

          <DetailSection title="Business Impact">
            <ul className="space-y-2" role="list">
              {project.businessImpact.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </DetailSection>

          <DetailSection title="Lessons Learned">
            <ul className="space-y-2" role="list">
              {project.lessonsLearned.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-text-muted" />
                  {item}
                </li>
              ))}
            </ul>
          </DetailSection>
        </div>
      </div>
    </div>
  );
}
