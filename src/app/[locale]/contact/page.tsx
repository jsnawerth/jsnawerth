import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ContactForm } from "@/components/ContactForm";
import { siteConfig } from "@/data/site";
import { isLocale, routing } from "@/i18n/routing";
import { createPageMetadata } from "@/lib/metadata";
import { seoCopy } from "@/data/seo";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return createPageMetadata({
    locale,
    title: seoCopy[locale].contactTitle,
    description: seoCopy[locale].contactDescription,
    path: "contact",
  });
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("contact");
  const [github, linkedIn] = siteConfig.socials;

  return (
    <main
      id='main-content'
      className='container page-top contact-page page-enter'
    >
      <header className='page-heading'>
        <p className='eyebrow'>{t("eyebrow")}</p>
        <h1>{t("title")}</h1>
        <p>{t("description")}</p>
      </header>
      <div className='contact-layout'>
        <aside className='contact-details'>
          <div className='contact-detail'>
            <p className='skill-label'>{t("emailLabel")}</p>
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email} ↗</a>
          </div>
          <div className='contact-detail'>
            <p className='skill-label'>{t("socialLabel")}</p>
            <div className='social-links'>
              {[github, linkedIn].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target='_blank'
                  rel='noreferrer'
                >
                  {social.label} ↗<span className='sr-only'> ({t("openNewTab")})</span>
                </a>
              ))}
            </div>
          </div>
        </aside>
        <section
          className='contact-form-panel'
          aria-labelledby='contact-form-heading'
        >
          <h2 id='contact-form-heading'>{t("formTitle")}</h2>
          <ContactForm
            locale={locale}
            copy={{
              name: t("name"),
              email: t("email"),
              message: t("message"),
              submit: t("submit"),
              privacy: t("privacy"),
            }}
          />
        </section>
      </div>
    </main>
  );
}
