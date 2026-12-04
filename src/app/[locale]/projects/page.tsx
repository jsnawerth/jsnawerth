import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { ProjectCatalog, type LocalizedProject } from "@/components/ProjectCatalog";
import { projects } from "@/data/projects";
import { isLocale, routing } from "@/i18n/routing";
import { createPageMetadata } from "@/lib/metadata";
import { seoCopy } from "@/data/seo";
import { Link } from "@/i18n/navigation";
import "./explorer.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return createPageMetadata({
    locale,
    title: seoCopy[locale].projectsTitle,
    description: seoCopy[locale].projectsDescription,
    path: "projects",
  });
}

export default async function ProjectsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const [t, messages] = await Promise.all([getTranslations("projects"), getMessages()]);
  const projectCopies = messages.projects.items;

  const localizedProjects: LocalizedProject[] = projects.map((project) => {
    const copy = projectCopies[project.slug];
    return {
      ...project,
      copy: {
        title: copy.title,
        alt: copy.alt,
        summary: copy.summary,
        category: t(project.category),
      },
    };
  });

  return (
    <main
      id='main-content'
      className='project-wheel-page'
    >
      <nav
        className='sr-only project-crawl-links'
        aria-label={t("title")}
      >
        <ul>
          {projects.map((project) => (
            <li key={project.slug}>
              <Link href={`/projects/${project.slug}`}>{projectCopies[project.slug].title}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <ProjectCatalog
        projects={localizedProjects}
        label={t("title")}
        description={t("description")}
        previous={t("previousProject")}
        next={t("nextProject")}
        caseStudy={t("caseStudy")}
        liveDemo={t("liveDemo")}
        liveWebsite={t("liveWebsite")}
        openNewTab={t("openNewTab")}
      />
    </main>
  );
}
