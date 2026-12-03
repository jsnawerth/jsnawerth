import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ClosingContactHero } from "@/components/ClosingContactHero";
import { AboutTimeline } from "@/components/AboutTimeline";
import { aboutCopy } from "@/data/about";
import { siteConfig } from "@/data/site";
import { isLocale, routing } from "@/i18n/routing";
import { createPageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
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

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const copy = aboutCopy[locale];
  const cv = siteConfig.cvHrefs[locale];

  return (
    <main
      id='main-content'
      className='about-editorial'
    >
      <header className='container about-hero'>
        <div className='about-hero-heading'>
          <p className='eyebrow'>{copy.eyebrow}</p>
          <h1>{copy.title}</h1>
          <p className='about-hero-tags'>{copy.tags}</p>
        </div>
        <div className='about-hero-body'>
          <Image
            className='about-hero-portrait'
            src='/resources/img/professional-portrait.webp'
            alt={copy.portraitAlt}
            width={768}
            height={1024}
            sizes='(max-width: 620px) 90vw, (max-width: 820px) 560px, 50vw'
          />
          <div className='about-hero-intro'>
            <p>{copy.intro}</p>
            <p>{copy.introMore}</p>
          </div>
        </div>
      </header>
      <section className='about-editorial-section about-journey'>
        <div className='container about-section-heading'>
          <span className='about-kicker'>01 / 05</span>
          <div>
            <p className='eyebrow'>{copy.journeyEyebrow}</p>
            <h2 className='section-heading'>{copy.journeyTitle}</h2>
            <div className='about-prose'>
              <p>{copy.journey}</p>
              <p>{copy.journeyMore}</p>
            </div>
          </div>
        </div>
      </section>
      <AboutTimeline
        eyebrow={copy.timelineEyebrow}
        title={copy.timelineTitle}
        label={copy.timelineLabel}
        note={copy.timelineNote}
        milestones={copy.milestones}
      />
      <section className='about-editorial-section'>
        <div className='container about-section-heading'>
          <span className='about-kicker'>03 / 05</span>
          <div>
            <p className='eyebrow'>{copy.experienceEyebrow}</p>
            <h2 className='section-heading'>{copy.experienceTitle}</h2>
            <div className='about-disciplines'>
              {copy.experience.map((item, index) => (
                <article key={item.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className='about-editorial-section about-international'>
        <div className='container about-section-heading'>
          <span className='about-kicker'>04 / 05</span>
          <div>
            <p className='eyebrow'>{copy.internationalEyebrow}</p>
            <h2 className='section-heading'>{copy.internationalTitle}</h2>
            <p className='about-international-intro'>{copy.international}</p>
            <div className='about-places'>
              {copy.places.map((place) => (
                <div key={place.name}>
                  <h3>{place.name}</h3>
                  <p>{place.description}</p>
                </div>
              ))}
            </div>
            <h3 className='about-languages-title'>{copy.languagesTitle}</h3>
            <dl className='about-languages'>
              {copy.languages.map((language) => (
                <div key={language.name}>
                  <dt>{language.name}</dt>
                  <dd>{language.level}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      <section className='about-editorial-section about-cv'>
        <div className='container about-section-heading'>
          <span className='about-kicker'>05 / 05</span>
          <div>
            <p className='eyebrow'>{copy.cvEyebrow}</p>
            <h2 className='section-heading'>{copy.cvTitle}</h2>
            <p>{copy.cvDescription}</p>
            {cv && (
              <div className='about-cv-actions'>
                <a
                  className='text-link'
                  href={cv}
                  target='_blank'
                  rel='noreferrer'
                >
                  {copy.cvView} ↗
                </a>
                <a
                  className='text-link'
                  href={cv}
                  download
                >
                  {copy.cvDownload} ↓
                </a>
              </div>
            )}
          </div>
        </div>
      </section>
      <ClosingContactHero
        eyebrow={t("contactEyebrow")}
        title={t("contactTitle")}
        description={t("contactDescription")}
        contact={t("contactLink")}
      />
    </main>
  );
}
