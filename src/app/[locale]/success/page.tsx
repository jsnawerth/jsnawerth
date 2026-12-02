import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { MagneticLink } from "@/components/MagneticLink";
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
    title: t("success"),
    description: t("description"),
    path: "success",
    noIndex: true,
  });
}

export default async function SuccessPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("contact");

  return (
    <main id="main-content" className="container page-top success-page page-enter">
      <p className="eyebrow">{t("eyebrow")}</p>
      <h1 className="display-heading">{t("successTitle")}</h1>
      <p>{t("successDescription")}</p>
      <MagneticLink className="button-primary" href="/">
        {t("backHome")} <span aria-hidden="true">↗</span>
      </MagneticLink>
    </main>
  );
}
