import { ProjectImage } from "./ProjectImage";
import { ProjectCaseStudySection } from "./ProjectCaseStudySection";

export type ProjectCaseStudyCopy = {
  title: string;
  headline?: string;
  summary: string;
  alt: string;
  overview: string;
  features: readonly string[];
};

export function ProjectCaseStudyHero({
  number,
  total,
  label,
  category,
  status,
  creativeLabel,
  technologiesLabel,
  project,
  copy,
}: {
  number: number;
  total: number;
  label: string;
  category: string;
  status: string;
  creativeLabel: string;
  technologiesLabel: string;
  project: {
    slug: string;
    image: string;
    imageWidth: number;
    imageHeight: number;
    technologies: readonly string[];
  };
  copy: ProjectCaseStudyCopy;
}) {
  return (
    <ProjectCaseStudySection
      number={number}
      total={total}
      label={label}
      className="case-study-hero"
    >
      <div className="case-study-hero-topline">
        <div className="case-study-hero-identity">
          <p className="project-meta" id="project-hero-meta">
            {category} <span aria-hidden="true">·</span> {status}
          </p>
          <h1 id="project-hero-title" tabIndex={-1}>{copy.title}</h1>
        </div>
        <p className="case-study-hero-summary">{copy.summary}</p>
      </div>

      <div className="case-study-hero-artwork">
        <div className="case-study-hero-image">
          <ProjectImage
            src={project.image}
            alt={copy.alt}
            width={project.imageWidth}
            height={project.imageHeight}
            sizes="(max-width: 620px) calc(100vw - 2.3rem), (max-width: 900px) 90vw, min(82vw, 1180px)"
            transitionSlug={project.slug}
            transitionId="project-hero-image"
            priority
          />
        </div>
        <div className="case-study-hero-headline" data-case-study-reveal>
          <p className="case-study-hero-headline-label">{creativeLabel}</p>
          <h2>{copy.headline?.trim() || copy.title}</h2>
        </div>
      </div>

      <div className="case-study-hero-details">
        <p className="case-study-hero-category">{category}</p>
        <ul className="case-study-tech" aria-label={technologiesLabel}>
          {project.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
      </div>
    </ProjectCaseStudySection>
  );
}
