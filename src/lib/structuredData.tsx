import { siteConfig, siteOrigin } from "@/data/site";
import type { Locale } from "@/i18n/routing";

export const personId = new URL("/#person", siteOrigin).toString();
export const websiteId = new URL("/#website", siteOrigin).toString();

export function personData() {
  return {
    "@type": "Person",
    "@id": personId,
    name: siteConfig.name,
    jobTitle: "Full-Stack Developer",
    url: new URL("/en", siteOrigin).toString(),
    image: new URL("/resources/img/professional-portrait.webp", siteOrigin).toString(),
    sameAs: siteConfig.socials.filter((social) => social.verified).map((social) => social.href),
    knowsLanguage: ["es", "it", "en", "el"],
    knowsAbout: ["Web development", "React", "Next.js", "TypeScript", "JavaScript", "Supabase", "IT support"],
    address: { "@type": "PostalAddress", addressCountry: "IT" },
  };
}

export function homeStructuredData(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      personData(),
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: new URL(`/${locale}`, siteOrigin).toString(),
        name: `${siteConfig.wordmark} ${siteConfig.name}`,
        inLanguage: locale,
        publisher: { "@id": personId },
      },
    ],
  };
}

export function JsonLd({ value }: { value: object }) {
  return (
    <script
      type='application/ld+json'
      dangerouslySetInnerHTML={{ __html: JSON.stringify(value).replace(/</g, "\\u003c") }}
    />
  );
}
