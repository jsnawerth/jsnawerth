import { getTranslations } from "next-intl/server";
import { siteConfig } from "@/data/site";

export async function SiteFooter() {
  const t = await getTranslations("footer");

  return (
    <footer className='site-footer'>
      <div className='footer-inner container'>
        <div className='footer-signoff'>
          <span className='footer-wordmark'>JSNV.</span>
          <span>{t("note")}</span>
        </div>
        <div className='footer-links'>
          {siteConfig.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target='_blank'
              rel='noreferrer'
            >
              {social.label}
              <span className='sr-only'> ({t("openNewTab")})</span>
            </a>
          ))}
          <a href='#top'>
            {t("top")} ↑
          </a>
        </div>
        <p>{t("copyright", { year: new Date().getFullYear() })}</p>
      </div>
    </footer>
  );
}
