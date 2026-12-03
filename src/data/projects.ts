export type ProjectCategory = "frontend" | "business";

export type ProjectCaseStudyImageLayout =
  | "wide"
  | "centered"
  | "pair"
  | "comparison";

export type ProjectCaseStudyImage = {
  src: string;
  width: number;
  height: number;
  alt: Record<"en" | "it" | "es", string>;
};

export type ProjectCaseStudy = {
  sourceHref?: string;
  galleryLayout?: ProjectCaseStudyImageLayout;
  gallery?: readonly ProjectCaseStudyImage[];
};

type ProjectDefinition = {
  slug: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  portraitImage?: string;
  category: ProjectCategory;
  technologies: readonly string[];
  demoHref: string;
  featured: boolean;
  caseStudy?: ProjectCaseStudy;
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
    featured: false,
  },
  {
    slug: "phrase-generator",
    image: "/resources/img/phrase-gen.png",
    imageWidth: 878,
    imageHeight: 439,
    category: "frontend",
    technologies: ["HTML", "CSS", "JavaScript"],
    demoHref: "/demos/phrase-gen/index.html",
    featured: false,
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
    featured: false,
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
] as const satisfies readonly ProjectDefinition[];

export type ProjectSlug = (typeof projects)[number]["slug"];
export type Project = Omit<ProjectDefinition, "slug"> & { slug: ProjectSlug };

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
