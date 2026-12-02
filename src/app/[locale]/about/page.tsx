import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SkillsList } from "@/components/SkillsList";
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
    title: t("about"),
    description: t("description"),
    path: "about",
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("about");

  return (
    <main id="main-content" className="container page-top">
      <header className="page-heading about-page-heading">
        <p className="eyebrow">{t("eyebrow")}</p>
        <h1>{t("title")}</h1>
        <p>{t("lead")}</p>
      </header>
      <div className="about-content">
        <section className="about-story">
          <div className="about-section-number">01</div>
          <div className="about-copy">
            <h2>{t("storyTitle")}</h2>
            <p>{t("story")}</p>
          </div>
        </section>
        <section className="about-story">
          <div className="about-section-number">02</div>
          <div className="about-copy">
            <h2>{t("approachTitle")}</h2>
            <p>{t("approach")}</p>
          </div>
        </section>
        <section className="about-story">
          <div className="about-section-number">03</div>
          <div className="about-copy">
            <h2>{t("languagesTitle")}</h2>
            <p>{t("languages")}</p>
          </div>
        </section>
      </div>
      <section className="skills-section">
        <div className="skills-heading">
          <p className="eyebrow">{t("skillsEyebrow")}</p>
          <h2 className="section-heading">{t("expertiseTitle")}</h2>
          <p>{t("expertiseDescription")}</p>
        </div>
        <SkillsList />
      </section>
    </main>
  );
}
