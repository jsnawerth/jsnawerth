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
  image = "/resources/img/social/default.jpg",
}: {
  locale: Locale;
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
  image?: string;
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "metadata" });
  const pageTitle = title === "title" ? t("title") : title;
  const pageDescription = description === "description" ? t("description") : description;
  const canonicalPath = `/${locale}${path ? `/${path.replace(/^\/+/, "")}` : ""}`;
  const languages = Object.fromEntries(routing.locales.map((supportedLocale) => [supportedLocale, new URL(`/${supportedLocale}${path ? `/${path.replace(/^\/+/, "")}` : ""}`, siteOrigin).toString()]));
  languages["x-default"] = new URL(`/${routing.defaultLocale}${path ? `/${path.replace(/^\/+/, "")}` : ""}`, siteOrigin).toString();
  const canonical = new URL(canonicalPath, siteOrigin);

  return {
    metadataBase: new URL(siteOrigin),
    title: pageTitle,
    description: pageDescription,
    alternates: { canonical, languages },
    robots: noIndex || (process.env.CONTEXT && process.env.CONTEXT !== "production") ? { index: false, follow: false } : { index: true, follow: true },
    icons: { icon: "/resources/img/favicon.svg", shortcut: "/resources/img/favicon.png" },
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
      other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: canonical,
      siteName: `${siteConfig.wordmark} ${siteConfig.name}`,
      locale: { en: "en_US", it: "it_IT", es: "es_ES" }[locale],
      alternateLocale: routing.locales.filter((item) => item !== locale).map((item) => ({ en: "en_US", it: "it_IT", es: "es_ES" })[item]),
      type: "website",
      images: [
        {
          url: new URL(image, siteOrigin),
          width: 1200,
          height: 630,
          alt: pageTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [{ url: new URL(image, siteOrigin), alt: pageTitle }],
    },
  };
}
