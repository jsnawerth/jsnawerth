export type ProjectCategory = "frontend" | "business";

export type Project = {
  slug: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  category: ProjectCategory;
  technologies: readonly string[];
  demoHref: string;
  featured: boolean;
};

export const projects = [
  {
    slug: "responsive-club",
    image: "/resources/img/responsive-club.png",
    imageWidth: 880,
    imageHeight: 440,
    category: "business",
    technologies: ["HTML", "CSS", "JavaScript"],
    demoHref: "/demos/responsive-club/club.html",
    featured: true,
  },
  {
    slug: "phrase-generator",
    image: "/resources/img/phrase-gen.png",
    imageWidth: 878,
    imageHeight: 439,
    category: "frontend",
    technologies: ["HTML", "CSS", "JavaScript"],
    demoHref: "/demos/phrase-gen/index.html",
    featured: true,
  },
  {
    slug: "business-site",
    image: "/resources/img/responsive-business.png",
    imageWidth: 854,
    imageHeight: 427,
    category: "business",
    technologies: ["HTML", "CSS", "JavaScript"],
    demoHref: "/demos/business-site/business.html",
    featured: true,
  },
  {
    slug: "colmar-academy",
    image: "/resources/img/colmar-academy.png",
    imageWidth: 924,
    imageHeight: 462,
    category: "frontend",
    technologies: ["HTML", "CSS"],
    demoHref: "/demos/capstone_colmar/colmar-academy.html",
    featured: true,
  },
  {
    slug: "web-style-guide",
    image: "/resources/img/web-style.png",
    imageWidth: 918,
    imageHeight: 459,
    category: "frontend",
    technologies: ["HTML", "CSS", "JavaScript"],
    demoHref: "/demos/web-style-guide/style-guide.html",
    featured: true,
  },
  {
    slug: "ecommerce",
    image: "/resources/img/ecommerce.png",
    imageWidth: 1440,
    imageHeight: 720,
    category: "frontend",
    technologies: ["HTML", "CSS", "JavaScript modules", "JSON", "localStorage"],
    demoHref: "/demos/ecommerce/index.html",
    featured: true,
  },
] as const satisfies Project[];

export type ProjectSlug = (typeof projects)[number]["slug"];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
