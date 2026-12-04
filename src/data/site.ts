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
  socials: [
    { label: "GitHub", href: "https://github.com/jsnawerth", verified: true },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/jsnawerth/", verified: false },
  ],
};

export const siteOrigin = process.env.NEXT_PUBLIC_SITE_URL || "https://jsnvportfolio.netlify.app";
