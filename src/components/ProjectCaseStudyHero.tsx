import { ProjectImage } from "./ProjectImage";
import { ProjectCaseStudySection } from "./ProjectCaseStudySection";
import { ProjectHeroEyebrow } from "./ProjectHeroEyebrow";
import { getProjectHero, type Project } from "@/data/projects";
import type { Locale } from "@/i18n/routing";

export type ProjectCaseStudyCopy = {
  title: string;
  headline?: string;
  summary: string;
  alt: string;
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
  locale,
}: {
  number: number;
  total: number;
  label: string;
  category: string;
  status: string;
  creativeLabel: string;
  technologiesLabel: string;
  project: Project;
  copy: ProjectCaseStudyCopy;
  locale: Locale;
}) {
  const image = getProjectHero(project);
  return (
    <ProjectCaseStudySection
      number={number}
      total={total}
      label={label}
      className='case-study-hero'
    >
      <div className='case-study-hero-topline'>
        <div className='case-study-hero-identity'>
          <p
            className='project-meta'
            id='project-hero-meta'
          >
            {category} <span aria-hidden='true'>·</span> {status}
          </p>
          <h1
            id='project-hero-title'
            tabIndex={-1}
          >
            {copy.title}
          </h1>
        </div>
        <p className='case-study-hero-summary'>{copy.summary}</p>
      </div>

      <div className='case-study-hero-artwork'>
        <div className='case-study-hero-image'>
          <ProjectImage
            src={image.src}
            alt={image.alt?.[locale] ?? copy.alt}
            width={image.width}
            height={image.height}
            sizes='(max-width: 620px) calc(100vw - 2.3rem), (max-width: 900px) 90vw, min(82vw, 1180px)'
            transitionSlug={project.slug}
            transitionId='project-hero-image'
            eager
          />
        </div>
        <div
          className='case-study-hero-headline'
          data-case-study-reveal
        >
          <ProjectHeroEyebrow locale={locale}>{creativeLabel}</ProjectHeroEyebrow>
          <h2>{copy.headline?.trim() || copy.title}</h2>
        </div>
      </div>

      <div className='case-study-hero-details'>
        <p className='case-study-hero-category'>{category}</p>
        <ul
          className='case-study-tech'
          aria-label={technologiesLabel}
        >
          {project.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
      </div>
    </ProjectCaseStudySection>
  );
}
