import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { MagneticLink } from "@/components/MagneticLink";
import { ProjectImage } from "@/components/ProjectImage";
import { getProject, projects } from "@/data/projects";
import { isLocale, routing } from "@/i18n/routing";
import { createPageMetadata } from "@/lib/metadata";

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

  return (
    <main id="main-content" className="container page-top case-study page-enter">
      <div className="case-study-topline">
        <p className="eyebrow">
          {t(project.category)} · {t("showcase")}
        </p>
        <p className="project-meta">{t("complete")}</p>
      </div>
      <header className="case-study-heading">
        <h1>{copy.title}</h1>
        <p>{copy.summary}</p>
      </header>
      <ProjectImage
        src={project.image}
        alt={copy.alt}
        width={project.imageWidth}
        height={project.imageHeight}
        priority
      />
      <div className="case-study-grid">
        <aside className="case-study-aside">
          <p className="skill-label">{t("builtWith")}</p>
          <ul className="case-study-tech">
            {project.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
          <a className="text-link" href={project.demoHref} target="_blank" rel="noreferrer">
            {t("liveDemo")} <span aria-hidden="true">↗</span>
            <span className="sr-only"> ({t("openNewTab")})</span>
          </a>
        </aside>
        <div className="case-study-content">
          <section>
            <p className="eyebrow">{t("overview")}</p>
            <h2>{copy.title}</h2>
            <p>{copy.overview}</p>
          </section>
          <section>
            <p className="eyebrow">{t("implemented")}</p>
            <ul className="feature-list">
              {copy.features.map((feature, index) => (
                <li key={feature}>
                  <span className="feature-number">0{index + 1}</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>
          <MagneticLink className="text-link" href="/projects">
            {t("backToProjects")} <span aria-hidden="true">↗</span>
          </MagneticLink>
        </div>
      </div>
    </main>
  );
}
