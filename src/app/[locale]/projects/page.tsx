import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { ProjectCatalog, type LocalizedProject } from "@/components/ProjectCatalog";
import { projects } from "@/data/projects";
import { isLocale, routing } from "@/i18n/routing";
import { createPageMetadata } from "@/lib/metadata";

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
        ...copy,
        category: t(project.category),
        kind: t("showcase"),
        status: t("complete"),
        technologyLabel: t("builtWith"),
        caseStudy: t("caseStudy"),
        liveDemo: t("liveDemo"),
        openNewTab: t("openNewTab"),
      },
    };
  });

  return (
    <main id="main-content" className="container page-top projects-page page-enter">
      <header className="page-heading">
        <p className="eyebrow">{t("eyebrow")}</p>
        <h1>{t("title")}</h1>
        <p>{t("description")}</p>
      </header>
      <ProjectCatalog
        projects={localizedProjects}
        filters={{
          all: t("all"),
          frontend: t("frontend"),
          business: t("business"),
          label: t("filterLabel"),
        }}
      />
    </main>
  );
}
