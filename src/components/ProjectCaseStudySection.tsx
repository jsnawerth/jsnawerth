import type { ReactNode } from "react";

export function ProjectCaseStudySection({
  number,
  total,
  label,
  children,
  className = "",
}: {
  number: number;
  total: number;
  label: string;
  children: ReactNode;
  className?: string;
}) {
  const index = String(number).padStart(2, "0");
  const count = String(total).padStart(2, "0");

  return (
    <section
      className={`case-study-section ${className}`.trim()}
      aria-label={label}
      data-case-study-section
    >
      <header className="case-study-section-top">
        <p className="eyebrow">{label}</p>
        <p className="case-study-section-index" aria-label={`${number} of ${total}`}>
          {index}<span aria-hidden="true"> / {count}</span>
        </p>
      </header>
      {children}
    </section>
  );
}
