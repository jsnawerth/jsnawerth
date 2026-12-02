import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { siteConfig, siteOrigin } from "@/data/site";

export async function createPageMetadata({
  locale,
  title,
  description,
  path,
  noIndex,
}: {
  locale: Locale;
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "metadata" });
  const pageTitle = title === "title" ? t("title") : `${title} — ${siteConfig.name}`;
  const pageDescription = description === "description" ? t("description") : description;
  const canonicalPath = `/${locale}${path ? `/${path.replace(/^\/+/, "")}` : ""}`;
  const languages = Object.fromEntries(
    routing.locales.map((supportedLocale) => [
      supportedLocale,
      new URL(`/${supportedLocale}${path ? `/${path.replace(/^\/+/, "")}` : ""}`, siteOrigin),
    ]),
  );
  languages["x-default"] = new URL(
    `/en${path ? `/${path.replace(/^\/+/, "")}` : ""}`,
    siteOrigin,
  );
  const canonical = new URL(canonicalPath, siteOrigin);

  return {
    metadataBase: new URL(siteOrigin),
    title: pageTitle,
    description: pageDescription,
    alternates: { canonical, languages },
    robots: noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: canonical,
      siteName: siteConfig.name,
      locale,
      type: "website",
      images: [
        {
          url: new URL(`/${locale}/opengraph-image`, siteOrigin),
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [new URL(`/${locale}/opengraph-image`, siteOrigin)],
    },
  };
}
