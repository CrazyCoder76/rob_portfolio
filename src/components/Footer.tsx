import { personalInfo } from "../data/portfolio";

const socialLinks = [
  { label: "GitHub", href: personalInfo.github },
  { label: "LinkedIn", href: personalInfo.linkedin },
  { label: "Email", href: `mailto:${personalInfo.email}` },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-page py-6 sm:py-8">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 md:px-8">
        <p className="text-center text-xs text-text-muted sm:text-left sm:text-sm">
          &copy; {year} {personalInfo.name} All rights reserved.
        </p>
        <nav aria-label="Social links">
          <ul className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-text-secondary transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  {...(link.label !== "Email" && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  })}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
