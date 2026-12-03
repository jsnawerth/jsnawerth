import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { ProjectCatalog, type LocalizedProject } from "@/components/ProjectCatalog";
import { projects } from "@/data/projects";
import { isLocale, routing } from "@/i18n/routing";
import { createPageMetadata } from "@/lib/metadata";
import "./explorer.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "metadata" });
  return createPageMetadata({
    locale,
    title: t("projects"),
    description: t("description"),
    path: "projects",
  });
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const [t, messages] = await Promise.all([
    getTranslations("projects"),
    getMessages(),
  ]);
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
    <main id="main-content" className="project-wheel-page">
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
