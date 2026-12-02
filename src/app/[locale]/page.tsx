import type { Metadata } from "next";
import Image from "next/image";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { MagneticLink } from "@/components/MagneticLink";
import { ProjectCard, type ProjectCardCopy } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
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
  const projectLabels = {
    kind: projectsT("showcase"),
    status: projectsT("complete"),
    technologyLabel: projectsT("builtWith"),
    caseStudy: projectsT("caseStudy"),
    liveDemo: projectsT("liveDemo"),
    openNewTab: projectsT("openNewTab"),
  };
  const projectCopies = messages.projects.items;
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
        <section
          className={`hero hero--${siteConfig.heroVariant}`}
          id='top'
        >
          <div className='hero-inner container'>
            <div className='hero-main'>
              <p className='eyebrow hero-eyebrow'>{t("eyebrow")}</p>
              {siteConfig.availability && (
                <p className='availability'>
                  <span aria-hidden='true' />
                  {t("availability")}
                </p>
              )}
              <h1 className='display-heading hero-title'>
                <span className='hero-line'>{t("headline")}</span>
                <span className='hero-line hero-title-accent'>{t("headlineAccent")}</span>
              </h1>
              <p className='hero-intro'>{t("intro")}</p>
              <div className='hero-actions'>
                <MagneticLink
                  className='button-primary'
                  href='/projects'
                >
                  {t("explore")} <span aria-hidden='true'>↘</span>
                </MagneticLink>
                <MagneticLink
                  className='button-secondary'
                  href='/contact'
                >
                  {t("contact")} <span aria-hidden='true'>↗</span>
                </MagneticLink>
                {siteConfig.cvHref && (
                  <a
                    className='text-link'
                    href={siteConfig.cvHref}
                    download
                  >
                    {t("downloadCv")} ↓
                  </a>
                )}
              </div>
            </div>
            <div
              className='hero-aside'
              aria-hidden={siteConfig.heroVariant === "typography" || !siteConfig.heroPortrait ? true : undefined}
            >
              {siteConfig.heroPortrait && siteConfig.heroVariant !== "typography" ? (
                <Image
                  className={`hero-portrait hero-portrait--${siteConfig.heroVariant}`}
                  src={siteConfig.heroPortrait.src}
                  alt={siteConfig.heroPortrait.alt}
                  width={siteConfig.heroPortrait.width}
                  height={siteConfig.heroPortrait.height}
                  priority
                />
              ) : (
                <>
                  <div className='hero-orbit hero-orbit-one' />
                  <div className='hero-orbit hero-orbit-two' />
                  <div className='hero-coordinate'>
                    45° 58′ N <br /> 9° 26′ E
                  </div>
                  <span className='hero-mark'>JSNV.</span>
                </>
              )}
            </div>
            <a
              className='scroll-cue'
              href='#selected-work'
            >
              <span>{t("scroll")}</span>
              <span aria-hidden='true'>↓</span>
            </a>
            <p className='hero-location'>
              {t("location")} · {t("role")}
            </p>
          </div>
        </section>

        <section
          className='work-section section-space'
          id='selected-work'
        >
          <div className='container'>
            <Reveal className='section-intro'>
              <div className='section-intro-copy'>
                <p className='eyebrow'>{t("workEyebrow")}</p>
                <h2 className='section-heading'>{t("workTitle")}</h2>
              </div>
              <p>{t("workDescription")}</p>
            </Reveal>
            <div className='projects-grid home-projects'>
              {projects
                .filter((project) => project.featured)
                .map((project) => {
                  const copy = projectCopies[project.slug];
                  const cardCopy: ProjectCardCopy = {
                    ...copy,
                    category: projectsT(project.category),
                    ...projectLabels,
                  };
                  return (
                    <ProjectCard
                      key={project.slug}
                      project={project}
                      copy={cardCopy}
                    />
                  );
                })}
            </div>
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

        <section className='expertise-section section-space'>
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

        <section className='about-preview section-space'>
          <div className='container about-preview-layout'>
            <div
              className='about-index'
              aria-hidden='true'
            >
              02 / 03
            </div>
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

        <section className='contact-cta section-space'>
          <div className='container contact-cta-inner'>
            <Reveal>
              <p className='eyebrow'>{t("contactEyebrow")}</p>
              <h2 className='display-heading'>{t("contactTitle")}</h2>
              <p>{t("contactDescription")}</p>
              <MagneticLink
                className='button-primary'
                href='/contact'
              >
                {t("contactLink")} <span aria-hidden='true'>↗</span>
              </MagneticLink>
            </Reveal>
          </div>
        </section>
      </main>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
    </>
  );
}
