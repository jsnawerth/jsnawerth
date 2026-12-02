"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import type { Project, ProjectCategory } from "@/data/projects";
import { ProjectCard, type ProjectCardCopy } from "./ProjectCard";

export type LocalizedProject = Project & { copy: ProjectCardCopy };

export function ProjectCatalog({
  projects,
  filters,
}: {
  projects: LocalizedProject[];
  filters: { all: string; frontend: string; business: string; label: string };
}) {
  const t = useTranslations("projects");
  const [category, setCategory] = useState<ProjectCategory | "all">("all");
  const visibleProjects =
    category === "all" ? projects : projects.filter((project) => project.category === category);
  const options: { value: ProjectCategory | "all"; label: string }[] = [
    { value: "all", label: filters.all },
    { value: "frontend", label: filters.frontend },
    { value: "business", label: filters.business },
  ];

  return (
    <>
      <div className="project-filters" role="group" aria-label={filters.label}>
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={category === option.value}
            onClick={() => setCategory(option.value)}
          >
            {option.label}
            {category === option.value && (
              <span>
                {" "}
                · {visibleProjects.length}
              </span>
            )}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {t("resultsCount", { count: visibleProjects.length })}
      </p>
      <div className="projects-grid">
        {visibleProjects.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            copy={project.copy}
          />
        ))}
      </div>
    </>
  );
}
