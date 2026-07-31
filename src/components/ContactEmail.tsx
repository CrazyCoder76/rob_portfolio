import { useCallback, useState } from "react";
import { personalInfo } from "../data/portfolio";

interface ContactEmailProps {
  className?: string;
  buttonClassName?: string;
}

export function ContactEmail({ className = "", buttonClassName = "" }: ContactEmailProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = personalInfo.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  }, []);

  return (
    <div className={className}>
      <button
        type="button"
        className={`inline-flex items-center justify-center rounded-md border border-border bg-card px-5 py-2.5 text-sm font-medium text-text-primary shadow-sm transition-all duration-200 hover:border-gray-300 hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:hover:border-gray-600 ${buttonClassName}`}
        aria-expanded={isVisible}
        aria-controls="contact-email-panel"
        onClick={() => setIsVisible((visible) => !visible)}
      >
        Contact
      </button>

      {isVisible && (
        <div
          id="contact-email-panel"
          className="mt-4 animate-slide-up rounded-lg border border-border bg-card p-4 shadow-sm sm:p-5"
          role="region"
          aria-label="Email contact"
        >
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-text-muted">
            Email
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <a
              href={`mailto:${personalInfo.email}`}
              className="break-all text-sm font-medium text-text-primary transition-colors hover:text-accent sm:text-base"
            >
              {personalInfo.email}
            </a>
            <button
              type="button"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              onClick={handleCopy}
            >
              {copied ? (
                <>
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
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Copied
                </>
              ) : (
                <>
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
                      d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                  Copy
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
