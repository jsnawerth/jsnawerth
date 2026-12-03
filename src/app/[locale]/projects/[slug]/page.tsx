import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { CaseStudyMotion } from "@/components/CaseStudyMotion";
import { ProjectBackLink } from "@/components/ProjectBackLink";
import { ProjectCaseStudyGallery } from "@/components/ProjectCaseStudyGallery";
import { ProjectCaseStudyHero } from "@/components/ProjectCaseStudyHero";
import { ProjectCaseStudySection } from "@/components/ProjectCaseStudySection";
import { ProjectNextProject } from "@/components/ProjectNextProject";
import { getProject, projects } from "@/data/projects";
import { isLocale, routing } from "@/i18n/routing";
import { createPageMetadata } from "@/lib/metadata";

const extendedSectionDefinitions = [
  { key: "objective", label: "objective" },
  { key: "approach", label: "approach" },
  { key: "architecture", label: "architecture" },
  { key: "backendServices", label: "backendServices" },
  { key: "databaseDesign", label: "databaseDesign" },
  { key: "authentication", label: "authentication" },
  { key: "integrations", label: "integrations" },
  { key: "responsiveInterfaces", label: "responsiveInterfaces" },
  { key: "technicalChallenges", label: "technicalChallenges" },
] as const;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    projects.map((project) => ({ locale, slug: project.slug })),
  );
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const project = getProject(slug);
  if (!project) return {};
  const messages = await getMessages({ locale });
  const copy = messages.projects.items[project.slug];
  return createPageMetadata({
    locale,
    title: copy.title,
    description: copy.summary,
    path: `projects/${slug}`,
  });
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const project = getProject(slug);
  if (!project) notFound();
  setRequestLocale(locale);

  const [t, messages] = await Promise.all([
    getTranslations("projects"),
    getMessages(),
  ]);
  const copy = messages.projects.items[project.slug];
  const extendedSections = extendedSectionDefinitions.flatMap(({ key, label }) => {
    const content = Reflect.get(copy, key);
    return typeof content === "string" && content.trim()
      ? [{ key, label: t(label), content }]
      : [];
  });
  const gallery = project.caseStudy?.gallery ?? [];
  const contentSections = [
    ...(copy.overview.trim()
      ? [{ type: "overview" as const, id: "overview" }]
      : []),
    ...(copy.features.length
      ? [{ type: "features" as const, id: "functionality" }]
      : []),
    ...extendedSections.map((section) => ({
      type: "text" as const,
      id: section.key,
      label: section.label,
      content: section.content,
    })),
    ...(gallery.length ? [{ type: "gallery" as const, id: "gallery" }] : []),
  ];
  const totalSections = contentSections.length + 2;
  const projectIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject =
    projects.length > 1 && projectIndex >= 0
      ? projects[(projectIndex + 1) % projects.length]
      : undefined;
  const nextCopy = nextProject
    ? messages.projects.items[nextProject.slug]
    : undefined;

  return (
    <CaseStudyMotion>
      <main
        id="main-content"
        className={`case-study case-study--editorial page-enter${nextProject ? " case-study--has-next" : ""}`}
        tabIndex={-1}
      >
        <ProjectCaseStudyHero
          number={1}
          total={totalSections}
          label={t("projectSection")}
          category={t(project.category)}
          status={t("complete")}
          creativeLabel={t("showcase")}
          technologiesLabel={t("builtWith")}
          project={project}
          copy={copy}
        />

        {contentSections.map((section, index) => {
          const number = index + 2;

          if (section.type === "overview") {
            return (
              <ProjectCaseStudySection
                key={section.id}
                number={number}
                total={totalSections}
                label={t("overview")}
              >
                <p className="case-study-lead" data-case-study-reveal>
                  {copy.overview}
                </p>
              </ProjectCaseStudySection>
            );
          }

          if (section.type === "features") {
            return (
              <ProjectCaseStudySection
                key={section.id}
                number={number}
                total={totalSections}
                label={t("implemented")}
              >
                <ul className="case-study-feature-list" data-case-study-reveal>
                  {copy.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </ProjectCaseStudySection>
            );
          }

          if (section.type === "text") {
            return (
              <ProjectCaseStudySection
                key={section.id}
                number={number}
                total={totalSections}
                label={section.label}
              >
                <p className="case-study-lead" data-case-study-reveal>
                  {section.content}
                </p>
              </ProjectCaseStudySection>
            );
          }

          return (
            <ProjectCaseStudySection
              key={section.id}
              number={number}
              total={totalSections}
              label={t("gallery")}
            >
              <ProjectCaseStudyGallery
                images={gallery}
                layout={project.caseStudy?.galleryLayout ?? "wide"}
                locale={locale}
              />
            </ProjectCaseStudySection>
          );
        })}

        <ProjectCaseStudySection
          number={totalSections}
          total={totalSections}
          label={t("explore")}
          className="case-study-explore"
        >
          <div className="case-study-explore-links" data-case-study-reveal>
            <a className="text-link" href={project.demoHref} target="_blank" rel="noreferrer">
              {t("liveDemo")} <span aria-hidden="true">↗</span>
              <span className="sr-only"> ({t("openNewTab")})</span>
            </a>
            {project.caseStudy?.sourceHref && (
              <a
                className="text-link"
                href={project.caseStudy.sourceHref}
                target="_blank"
                rel="noreferrer"
              >
                {t("sourceCode")} <span aria-hidden="true">↗</span>
                <span className="sr-only"> ({t("openNewTab")})</span>
              </a>
            )}
            <ProjectBackLink className="text-link" slug={project.slug}>
              {t("backToProjects")} <span aria-hidden="true">↗</span>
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
