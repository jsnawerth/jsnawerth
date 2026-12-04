import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { CaseStudyMotion } from "@/components/CaseStudyMotion";
import { ProjectBackLink } from "@/components/ProjectBackLink";
import { ProjectCaseStudyGallery } from "@/components/ProjectCaseStudyGallery";
import { ProjectCaseStudyHero } from "@/components/ProjectCaseStudyHero";
import { ProjectCaseStudySection } from "@/components/ProjectCaseStudySection";
import { ProjectNextProject } from "@/components/ProjectNextProject";
import { editorial } from "@/data/editorial";
import { getProject, projects } from "@/data/projects";
import { isLocale, routing } from "@/i18n/routing";
import { createPageMetadata } from "@/lib/metadata";
import { seoCopy } from "@/data/seo";
import { JsonLd, personId, websiteId } from "@/lib/structuredData";
import { siteOrigin } from "@/data/site";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => projects.map((project) => ({ locale, slug: project.slug })));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const project = getProject(slug);
  if (!project) return {};
  const messages = await getMessages({ locale });
  const copy = messages.projects.items[project.slug];
  return createPageMetadata({
    locale,
    title: `${seoCopy[locale].projectTitles[project.slug]} | JSNV`,
    description: project.slug === "ritmo-academy" ? seoCopy[locale].ritmoDescription : copy.summary,
    path: `projects/${slug}`,
    image: `/resources/img/social/${slug}.jpg`,
  });
}

export default async function ProjectPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const project = getProject(slug);
  if (!project) notFound();
  setRequestLocale(locale);

  const [t, messages] = await Promise.all([getTranslations("projects"), getMessages()]);
  const copy = messages.projects.items[project.slug];
  const sections = editorial[locale][project.slug].sections;
  const totalSections = sections.length + 2;
  const projectIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects.length > 1 && projectIndex >= 0 ? projects[(projectIndex + 1) % projects.length] : undefined;
  const nextCopy = nextProject ? messages.projects.items[nextProject.slug] : undefined;

  return (
    <CaseStudyMotion>
      <main
        id='main-content'
        className={`case-study case-study--editorial page-enter${nextProject ? " case-study--has-next" : ""}`}
        tabIndex={-1}
      >
        <JsonLd
          value={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "CreativeWork",
                "@id": `${new URL(`/${locale}/projects/${slug}`, siteOrigin)}#project`,
                name: project.fullTitle ?? copy.title,
                description: copy.summary,
                url: new URL(`/${locale}/projects/${slug}`, siteOrigin).toString(),
                image: new URL(`/resources/img/social/${slug}.jpg`, siteOrigin).toString(),
                author: { "@id": personId },
                isPartOf: { "@id": websiteId },
                inLanguage: locale,
                genre: t(project.category),
                sameAs: new URL(project.demoHref, siteOrigin).toString(),
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: t("title"), item: new URL(`/${locale}/projects`, siteOrigin).toString() },
                  { "@type": "ListItem", position: 2, name: copy.title, item: new URL(`/${locale}/projects/${slug}`, siteOrigin).toString() },
                ],
              },
            ],
          }}
        />
        <ProjectCaseStudyHero
          number={1}
          total={totalSections}
          label={t("projectSection")}
          category={t(project.category)}
          status={t(project.linkType === "website" ? "independentProject" : "complete")}
          creativeLabel={t("showcase")}
          technologiesLabel={t("builtWith")}
          project={project}
          copy={copy}
          locale={locale}
        />

        {sections.map((section, index) => (
          <ProjectCaseStudySection
            key={section.id ?? section.label}
            number={index + 2}
            total={totalSections}
            label={section.label}
          >
            <div
              className='case-study-editorial-layout'
              data-layout={section.id && project.caseStudy?.sectionVisuals?.[section.id]?.layout}
            >
              <div
                className='case-study-story'
                data-case-study-reveal
              >
                <h2>{section.heading}</h2>
                <div className='case-study-story-copy'>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.highlights && section.highlights.length > 0 && (
                    <ul className='case-study-feature-list'>
                      {section.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
              {section.id && project.caseStudy?.sectionVisuals?.[section.id] && (
                <ProjectCaseStudyGallery
                  {...project.caseStudy.sectionVisuals[section.id]}
                  locale={locale}
                />
              )}
            </div>
          </ProjectCaseStudySection>
        ))}

        <ProjectCaseStudySection
          number={totalSections}
          total={totalSections}
          label={t("explore")}
          className='case-study-explore'
        >
          <div
            className='case-study-explore-links'
            data-case-study-reveal
          >
            <a
              className='text-link'
              href={project.demoHref}
              target='_blank'
              rel='noreferrer'
            >
              {t(project.linkType === "website" ? "liveWebsite" : "liveDemo")} <span aria-hidden='true'>↗</span>
              <span className='sr-only'> ({t("openNewTab")})</span>
            </a>
            {project.caseStudy?.sourceHref && (
              <a
                className='text-link'
                href={project.caseStudy.sourceHref}
                target='_blank'
                rel='noreferrer'
              >
                {t("sourceCode")} <span aria-hidden='true'>↗</span>
                <span className='sr-only'> ({t("openNewTab")})</span>
              </a>
            )}
            <ProjectBackLink
              className='text-link'
              slug={project.slug}
            >
              {t("backToProjects")} <span aria-hidden='true'>↗</span>
            </ProjectBackLink>
          </div>
        </ProjectCaseStudySection>

        {nextProject && nextCopy && (
          <ProjectNextProject
            project={nextProject}
            title={nextCopy.title}
            alt={nextCopy.alt}
            category={t(nextProject.category)}
            eyebrow={t("nextProject")}
            action={t("caseStudy")}
          />
        )}
      </main>
    </CaseStudyMotion>
  );
}
