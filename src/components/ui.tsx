import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  children: ReactNode;
  className?: string;
}

export function Section({ id, children, className = "" }: SectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 py-12 sm:py-16 md:py-24 ${className}`}
      aria-labelledby={`${id}-heading`}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 md:px-8">{children}</div>
    </section>
  );
}

interface SectionHeadingProps {
  id: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({ id, title, subtitle }: SectionHeadingProps) {
  return (
    <header className="mb-8 sm:mb-12 md:mb-16">
      <h2
        id={`${id}-heading`}
        className="text-xl font-semibold tracking-tight text-text-primary sm:text-2xl md:text-3xl"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 max-w-2xl text-sm text-text-secondary sm:text-base">
          {subtitle}
        </p>
      )}
      <div className="mt-4 h-px w-12 bg-accent" aria-hidden="true" />
    </header>
  );
}

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline";
  external?: boolean;
  download?: boolean | string;
  onClick?: () => void;
  className?: string;
}

export function Button({
  href,
  children,
  variant = "outline",
  external = false,
  download = false,
  onClick,
  className = "",
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-5";

  const variants = {
    primary: "bg-accent text-white hover:bg-accent-hover shadow-sm",
    secondary:
      "bg-text-primary text-page hover:opacity-90 shadow-sm dark:bg-text-primary dark:text-page",
    outline:
      "border border-border bg-card text-text-primary hover:border-gray-300 hover:bg-surface shadow-sm dark:hover:border-gray-600",
  };

  const props = {
    href,
    onClick,
    className: `${baseStyles} ${variants[variant]} ${className}`,
    ...(external && { target: "_blank", rel: "noopener noreferrer" }),
    ...(download && { download: download === true ? "" : download }),
  };

  return <a {...props}>{children}</a>;
}

interface TagProps {
  label: string;
}

export function Tag({ label }: TagProps) {
  return (
    <span className="inline-block rounded-md border border-border bg-card px-2.5 py-1 text-xs text-text-secondary sm:px-3 sm:text-sm">
      {label}
    </span>
  );
}
