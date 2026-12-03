type HeroVariant = "portrait" | "typography" | "hybrid";
type HeroPortrait = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const siteConfig = {
  name: "Jerry Nawerth",
  wordmark: "JSNV.",
  email: "jnawerth93@gmail.com",
  timeZone: "Europe/Rome",
  heroVariant: "typography" as HeroVariant,
  heroPortrait: null as HeroPortrait | null,
  availability: null as { key: "available" | "selective" } | null,
  cvHrefs: { en: null, it: null, es: null } as Record<"en" | "it" | "es", string | null>,
  socials: [
    { label: "GitHub", href: "https://github.com/jsnawerth" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/jsnawerth/" },
  ],
};

export const siteOrigin =
  process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || "http://localhost:3000";
