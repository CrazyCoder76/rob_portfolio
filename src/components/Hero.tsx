import { personalInfo, professionalSummary } from "../data/portfolio";
import { ContactEmail } from "./ContactEmail";
import { Button } from "./ui";

export function Hero() {
  return (
    <section
      className="border-b border-border bg-page py-16 sm:py-20 md:py-32"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 md:px-8">
        <div className="max-w-3xl animate-slide-up">
          <p className="mb-4 text-xs font-medium uppercase tracking-widest text-accent sm:text-sm">
            Portfolio
          </p>
          <h1
            id="hero-heading"
            className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl md:text-5xl lg:text-6xl"
          >
            {personalInfo.name}
          </h1>
          <p className="mt-3 text-lg font-medium text-text-secondary sm:mt-4 sm:text-xl md:text-2xl">
            {personalInfo.title}
          </p>
          <p className="mt-6 text-sm leading-relaxed text-text-secondary sm:mt-8 sm:text-base md:text-lg">
            {professionalSummary}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap">
            <Button
              href={personalInfo.resumePath}
              variant="primary"
              download={personalInfo.resumeDownloadName}
              className="w-full sm:w-auto"
            >
              Download Resume
            </Button>
            <Button
              href={personalInfo.github}
              external
              variant="outline"
              className="w-full sm:w-auto"
            >
              GitHub
            </Button>
            <Button
              href={personalInfo.linkedin}
              external
              variant="outline"
              className="w-full sm:w-auto"
            >
              LinkedIn
            </Button>
            <ContactEmail
              className="w-full sm:w-auto"
              buttonClassName="w-full sm:w-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
