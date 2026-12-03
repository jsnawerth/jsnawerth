"use client";

import { motion } from "motion/react";
import { Link } from "@/i18n/navigation";
import type { Project } from "@/data/projects";
import { ProjectImage } from "./ProjectImage";

export type ProjectCardCopy = {
  title: string;
  summary: string;
  alt: string;
  category: string;
  kind: string;
  status: string;
  technologyLabel: string;
  caseStudy: string;
  liveDemo: string;
  openNewTab: string;
};

export function ProjectCard({
  project,
  copy,
}: {
  project: Project;
  copy: ProjectCardCopy;
}) {
  return (
    <motion.article
      className="project-card"
      initial={{ y: 12 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <Link
        className="project-card-visual-link"
        href={`/projects/${project.slug}`}
        aria-label={`${copy.caseStudy}: ${copy.title}`}
      >
        <ProjectImage
          src={project.image}
          alt={copy.alt}
          width={project.imageWidth}
          height={project.imageHeight}
          transitionSlug={project.slug}
        />
      </Link>
      <div className="project-card-copy">
        <div className="project-meta">
          <span>{copy.category}</span>
          <span>{copy.kind} · {copy.status}</span>
        </div>
        <div className="project-card-title-row">
          <div>
            <h3>
              <Link href={`/projects/${project.slug}`}>{copy.title}</Link>
            </h3>
            <p>{copy.summary}</p>
          </div>
          <Link
            className="project-arrow"
            href={`/projects/${project.slug}`}
            aria-label={`${copy.caseStudy}: ${copy.title}`}
          >
            ↗
          </Link>
        </div>
        <div className="project-card-bottom">
          <ul className="technology-list" aria-label={copy.technologyLabel}>
            {project.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
          <a href={project.demoHref} target="_blank" rel="noreferrer">
            {copy.liveDemo} <span aria-hidden="true">↗</span>
            <span className="sr-only"> ({copy.openNewTab})</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}
