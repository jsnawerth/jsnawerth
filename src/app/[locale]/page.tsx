import type { Metadata } from "next";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { ImmersiveHero } from "@/components/ImmersiveHero";
import { DigitalPortrait } from "@/components/DigitalPortrait";
import { ClosingContactHero } from "@/components/ClosingContactHero";
import { MagneticLink } from "@/components/MagneticLink";
import { FeaturedProjectGallery } from "@/components/FeaturedProjectGallery";
import { Reveal } from "@/components/Reveal";
import { SectionIndex } from "@/components/SectionIndex";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { getHomeSectionAnchor } from "@/data/homeSections";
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
  const expertise = t.raw("expertiseItems") as {
    number: string;
    title: string;
    description: string;
  }[];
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

        <section
          className='expertise-section section-space indexed-section'
          id={getHomeSectionAnchor("expertise")}
        >
          <SectionIndex section="expertise" />
          <div className='container expertise-layout'>
            <Reveal className='expertise-heading'>
              <p className='eyebrow'>{t("expertiseEyebrow")}</p>
              <h2 className='section-heading'>{t("expertiseTitle")}</h2>
              <p>{t("expertiseDescription")}</p>
            </Reveal>
            <div className='expertise-list'>
              {expertise.map((item) => (
                <Reveal
                  className='expertise-item'
                  key={item.number}
                >
                  <span className='expertise-number'>{item.number}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                  <span
                    className='expertise-arrow'
                    aria-hidden='true'
                  >
                    ↗
                  </span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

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
