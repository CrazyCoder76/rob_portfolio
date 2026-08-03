import { useCallback, useState } from "react";
import { personalInfo } from "../data/portfolio";
import { Button, Section, SectionHeading } from "./ui";

const contactItems = [
  {
    label: "Phone",
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone.replace(/\s/g, "")}`,
    external: false,
    copyable: false,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/robert-n-1492a0418",
    href: personalInfo.linkedin,
    external: true,
    copyable: false,
  },
  {
    label: "GitHub",
    value: "github.com/CrazyCoder76",
    href: personalInfo.github,
    external: true,
    copyable: false,
  },
];

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = personalInfo.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }, []);

  return (
    <Section id="contact" className="bg-surface">
      <SectionHeading
        id="contact"
        title="Contact"
        subtitle="Available for senior engineering roles and technical leadership opportunities."
      />
      <div className="grid gap-6 md:grid-cols-2 md:gap-8">
        <div className="space-y-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-text-muted">
              Email
            </p>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={`mailto:${personalInfo.email}`}
                className="break-all text-sm text-text-primary transition-colors hover:text-accent sm:text-base"
              >
                {personalInfo.email}
              </a>
              <button
                type="button"
                className="inline-flex w-fit items-center gap-2 rounded-md border border-border bg-card px-3 py-1.5 text-sm font-medium text-text-primary transition-colors hover:bg-page focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                onClick={handleCopyEmail}
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>

          {contactItems.map((item) => (
            <div key={item.label}>
              <p className="text-sm font-semibold uppercase tracking-wider text-text-muted">
                {item.label}
              </p>
              <a
                href={item.href}
                className="mt-1 inline-block break-all text-sm text-text-primary transition-colors hover:text-accent sm:text-base"
                {...(item.external && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
              >
                {item.value}
              </a>
            </div>
          ))}
        </div>
        <div className="flex flex-col justify-center rounded-lg border border-border bg-card p-5 shadow-sm sm:p-6 md:p-8">
          <h3 className="text-base font-semibold text-text-primary">Resume</h3>
          <p className="mt-2 text-sm leading-relaxed text-text-secondary">
            Download a PDF copy of my resume for offline review or sharing with
            hiring teams.
          </p>
          <div className="mt-6">
            <Button
              href={personalInfo.resumePath}
              variant="primary"
              download={personalInfo.resumeDownloadName}
              className="w-full sm:w-auto"
            >
              Download Resume
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
