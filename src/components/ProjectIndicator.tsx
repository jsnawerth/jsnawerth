"use client";

import { useEffect, useRef } from "react";

export function ProjectIndicator({
  projects,
  active,
  label,
  controls,
  onNavigate,
}: {
  projects: { slug: string; copy: { title: string } }[];
  active: number;
  label: string;
  controls: string;
  onNavigate: (index: number) => void;
}) {
  const dwell = useRef<number | undefined>(undefined);
  const cancel = () => window.clearTimeout(dwell.current);

  useEffect(() => () => window.clearTimeout(dwell.current), []);

  return (
    <nav className="project-indicator" aria-label={label} onPointerLeave={cancel}>
      {projects.map(({ slug, copy }, index) => (
        <button
          key={slug}
          type="button"
          className="project-indicator-button"
          aria-label={copy.title}
          aria-controls={controls}
          aria-current={index === active ? "true" : undefined}
          onPointerEnter={(event) => {
            if (event.pointerType !== "mouse" || event.buttons || index === active) return;
            cancel();
            dwell.current = window.setTimeout(() => onNavigate(index), 175);
          }}
          onPointerLeave={cancel}
          onPointerCancel={cancel}
          onClick={() => {
            cancel();
            onNavigate(index);
          }}
        >
          <span className="project-indicator-line" aria-hidden="true" />
          <span className="project-indicator-title" aria-hidden="true">{copy.title}</span>
        </button>
      ))}
    </nav>
  );
}
