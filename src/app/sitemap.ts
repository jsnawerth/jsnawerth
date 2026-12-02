import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { siteOrigin } from "@/data/site";
import { routing } from "@/i18n/routing";

const publicPaths = ["", "about", "projects", "contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...publicPaths,
    ...projects.map((project) => `projects/${project.slug}`),
  ];

  return paths.flatMap((path) =>
    routing.locales.map((locale) => {
      const url = new URL(`/${locale}${path ? `/${path}` : ""}`, siteOrigin).toString();
      const languages = Object.fromEntries(
        routing.locales.map((supportedLocale) => [
          supportedLocale,
          new URL(`/${supportedLocale}${path ? `/${path}` : ""}`, siteOrigin).toString(),
        ]),
      );
      languages["x-default"] = new URL(`/en${path ? `/${path}` : ""}`, siteOrigin).toString();

      return {
        url,
        changeFrequency: path === "" ? "monthly" : "yearly",
        priority: path === "" ? 1 : path.startsWith("projects/") ? 0.7 : 0.8,
        alternates: { languages },
      };
    }),
  );
}
