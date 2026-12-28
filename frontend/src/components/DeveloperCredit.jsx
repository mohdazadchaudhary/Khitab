export function DeveloperCredit({ className = '' }) {
  return (
    <a
      href="https://www.linkedin.com/in/mohdazadchaudhary5/"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Developed by © Mohd Azad Chaudhary on LinkedIn (opens in a new tab)"
      className={`inline-flex min-h-6 items-center rounded-sm font-sans text-[10px] uppercase tracking-[0.2em] text-on-surface-variant transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${className}`}
    >
      Developed by © Mohd Azad Chaudhary
    </a>
  );
}
