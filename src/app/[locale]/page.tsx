import type { Metadata } from "next";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { ImmersiveHero } from "@/components/ImmersiveHero";
import { DigitalPortrait } from "@/components/DigitalPortrait";
import { ClosingContactHero } from "@/components/ClosingContactHero";
import { MagneticLink } from "@/components/MagneticLink";
import { FeaturedProjectGallery } from "@/components/FeaturedProjectGallery";
import { ExpertiseSection } from "@/components/ExpertiseSection";
import { Reveal } from "@/components/Reveal";
import { SectionIndex } from "@/components/SectionIndex";
import { getProject, projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { getHomeSectionAnchor } from "@/data/homeSections";
import { expertiseDisciplines } from "@/data/expertise";
import { isLocale, routing } from "@/i18n/routing";
import { createPageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return createPageMetadata({ locale, title: "title", description: "description", path: "" });
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  setRequestLocale(locale);

  const [t, projectsT, messages] = await Promise.all([getTranslations("home"), getTranslations("projects"), getMessages()]);
  const featuredProjects = projects.filter((project) => project.featured).map((project) => ({
    ...project,
    copy: {
      ...messages.projects.items[project.slug],
      category: projectsT(project.category),
    },
  }));
  const expertise = expertiseDisciplines.map((discipline) => ({
    ...discipline,
    copy: messages.home.expertiseItems[discipline.id],
    projectLinks: discipline.projects.map((slug) => ({
      slug,
      title: getProject(slug)?.fullTitle ?? messages.projects.items[slug].title,
    })),
  }));
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: t("role"),
    url: process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || undefined,
    sameAs: siteConfig.socials.map((social) => social.href),
  };

  return (
    <>
      <main
        id='main-content'
        className='page-enter'
      >
        <ImmersiveHero
          locale={locale}
          eyebrow={t("eyebrow")}
          titleFirst={t("heroTitleFirst")}
          titleSecond={t("heroTitleSecond")}
          role={t("role")}
          intro={t("intro")}
          explore={t("explore")}
          contact={t("contact")}
          location={t("location")}
          scroll={t("scroll")}
          availability={siteConfig.availability ? t("availability") : null}
        />

        <section
          className='work-section section-space indexed-section'
          id={getHomeSectionAnchor("projects")}
        >
          <SectionIndex section="projects" />
          <div className='container'>
            <Reveal className='section-intro'>
              <div className='section-intro-copy'>
                <p className='eyebrow'>{t("workEyebrow")}</p>
                <h2 className='section-heading'>{t("workTitle")}</h2>
              </div>
              <p>{t("workDescription")}</p>
            </Reveal>
          </div>
          <FeaturedProjectGallery
            projects={featuredProjects}
            label={t("workTitle")}
            eyebrow={t("featuredProject")}
            previous={t("previousProject")}
            next={t("nextProject")}
            liveDemo={projectsT("liveDemo")}
            liveWebsite={projectsT("liveWebsite")}
            openNewTab={projectsT("openNewTab")}
          />
          <div className='container'>
            <div className='section-end-link'>
              <MagneticLink
                className='text-link'
                href='/projects'
              >
                {t("allProjects")} <span aria-hidden='true'>↗</span>
              </MagneticLink>
            </div>
          </div>
        </section>

        <ExpertiseSection
          items={expertise}
          eyebrow={t("expertiseEyebrow")}
          title={t("expertiseTitle")}
          description={t("expertiseDescription")}
          relatedLabel={t("expertiseRelated")}
          portfolioLabel={t("expertisePortfolio")}
          aboutLabel={t("expertiseAbout")}
        />

        <section
          className='about-preview section-space indexed-section'
          id={getHomeSectionAnchor("about")}
        >
          <SectionIndex section="about" />
          <div className='container about-preview-layout'>
            <DigitalPortrait alt={t("aboutPortraitAlt")} />
            <Reveal className='about-preview-copy'>
              <p className='eyebrow'>{t("aboutEyebrow")}</p>
              <h2 className='section-heading'>{t("aboutTitle")}</h2>
              <p>{t("aboutDescription")}</p>
              <MagneticLink
                className='text-link'
                href='/about'
              >
                {t("aboutLink")} <span aria-hidden='true'>↗</span>
              </MagneticLink>
            </Reveal>
          </div>
        </section>

        <ClosingContactHero
          eyebrow={t("contactEyebrow")}
          title={t("contactTitle")}
          description={t("contactDescription")}
          contact={t("contactLink")}
        />
      </main>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
    </>
  );
}
