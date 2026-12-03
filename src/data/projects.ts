export type ProjectCategory = "frontend" | "business" | "fullstack";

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

export type ProjectVisual = ProjectCaseStudyImage & {
  objectPosition?: string;
};
type ProjectDisplayImage = Omit<ProjectVisual, "alt"> & { alt?: ProjectVisual["alt"] };

export type ProjectVisuals = {
  cover?: ProjectVisual;
  featured?: ProjectVisual;
  hero?: ProjectVisual;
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
  visuals?: ProjectVisuals;
  category: ProjectCategory;
  technologies: readonly string[];
  demoHref: string;
  linkType?: "website" | "demo";
  fullTitle?: string;
  featured: boolean;
  caseStudy?: ProjectCaseStudy;
};

function conceptImage(
  src: string,
  alt: ProjectVisual["alt"],
  portrait = false,
  objectPosition?: string,
): ProjectVisual {
  return {
    src: `/resources/img/projects/${src}.webp`,
    width: portrait ? 1086 : 1774,
    height: portrait ? 1448 : 887,
    alt,
    objectPosition,
  };
}

export const projects = [
  {
    slug: "ritmo-academy",
    fullTitle: "Ritmo Academy",
    image: "/resources/projects/ritmo-academy/cover.webp",
    imageWidth: 1440,
    imageHeight: 720,
    category: "fullstack",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Stripe"],
    demoHref: "https://www.ritmoacademy.com/en",
    linkType: "website",
    featured: true,
    visuals: {
      cover: conceptImage("ritmo-academy/ritmo-cover", {
        en: "Two dancers in motion against a dark violet background",
        it: "Due ballerini in movimento su uno sfondo viola scuro",
        es: "Dos bailarines en movimiento sobre un fondo violeta oscuro",
      }),
      featured: conceptImage("ritmo-academy/ritmo-featured", {
        en: "A dancing couple in dramatic violet light",
        it: "Una coppia di ballerini illuminata da luce viola",
        es: "Una pareja de bailarines bajo luz violeta",
      }, true),
      hero: {
        src: "/resources/projects/ritmo-academy/desktop.webp",
        width: 1440,
        height: 900,
        alt: {
          en: "Ritmo Academy public homepage on a desktop screen",
          it: "Pagina pubblica di Ritmo Academy su uno schermo desktop",
          es: "Página pública de Ritmo Academy en una pantalla de escritorio",
        },
      },
    },
    caseStudy: {
      gallery: [{
        src: "/resources/projects/ritmo-academy/desktop.webp",
        width: 1440,
        height: 900,
        alt: {
          en: "Ritmo Academy public homepage on a desktop screen",
          it: "Pagina pubblica di Ritmo Academy su uno schermo desktop",
          es: "Página pública de Ritmo Academy en una pantalla de escritorio",
        },
      }, {
        src: "/resources/projects/ritmo-academy/mobile.webp",
        width: 540,
        height: 900,
        alt: {
          en: "Ritmo Academy public homepage on a mobile screen",
          it: "Pagina pubblica di Ritmo Academy su uno schermo mobile",
          es: "Página pública de Ritmo Academy en una pantalla móvil",
        },
      }],
      galleryLayout: "centered",
    },
  },
  {
    slug: "il-glicine",
    fullTitle: "Pasticceria Il Glicine",
    image: "/resources/projects/il-glicine/cover.webp",
    imageWidth: 1440,
    imageHeight: 720,
    category: "business",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    demoHref: "https://ilglicine.pages.dev/",
    linkType: "website",
    featured: true,
    visuals: {
      cover: conceptImage("il-glicine/glicine-cover", {
        en: "Artisan pastries beneath wisteria flowers",
        it: "Dolci artigianali sotto fiori di glicine",
        es: "Dulces artesanales bajo flores de glicina",
      }),
      featured: conceptImage("il-glicine/glicine-featured", {
        en: "Pastries and cappuccino beneath wisteria flowers",
        it: "Dolci e cappuccino sotto fiori di glicine",
        es: "Dulces y capuchino bajo flores de glicina",
      }, true),
      hero: {
        src: "/resources/projects/il-glicine/desktop.webp",
        width: 1440,
        height: 900,
        alt: {
          en: "Il Glicine demonstration homepage on a desktop screen",
          it: "Pagina dimostrativa di Il Glicine su uno schermo desktop",
          es: "Página de demostración de Il Glicine en una pantalla de escritorio",
        },
      },
    },
    caseStudy: {
      gallery: [{
        src: "/resources/projects/il-glicine/desktop.webp",
        width: 1440,
        height: 900,
        alt: {
          en: "Il Glicine demonstration homepage on a desktop screen",
          it: "Pagina dimostrativa di Il Glicine su uno schermo desktop",
          es: "Página de demostración de Il Glicine en una pantalla de escritorio",
        },
      }, {
        src: "/resources/projects/il-glicine/mobile.webp",
        width: 540,
        height: 900,
        alt: {
          en: "Il Glicine demonstration homepage on a mobile screen",
          it: "Pagina dimostrativa di Il Glicine su uno schermo mobile",
          es: "Página de demostración de Il Glicine en una pantalla móvil",
        },
      }],
      galleryLayout: "centered",
    },
  },
  {
    slug: "buzzoni",
    fullTitle: "Officina Autoriparazioni Buzzoni Alfio",
    image: "/resources/projects/buzzoni/cover.webp",
    imageWidth: 1440,
    imageHeight: 720,
    category: "business",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    demoHref: "https://buzzoni.pages.dev/",
    linkType: "website",
    featured: true,
    visuals: {
      cover: conceptImage("buzzoni/buzzoni-cover", {
        en: "Engine components in a dimly lit automotive workshop",
        it: "Componenti di un motore in un'officina dalle luci soffuse",
        es: "Componentes de un motor en un taller con luz tenue",
      }, false, "65% center"),
      featured: conceptImage("buzzoni/buzzoni-featured", {
        en: "A red brake caliper and ventilated brake disc",
        it: "Una pinza freno rossa e un disco ventilato",
        es: "Una pinza de freno roja y un disco ventilado",
      }, true),
      hero: {
        src: "/resources/projects/buzzoni/desktop.webp",
        width: 1440,
        height: 900,
        alt: {
          en: "Buzzoni demonstration homepage on a desktop screen",
          it: "Pagina dimostrativa di Buzzoni su uno schermo desktop",
          es: "Página de demostración de Buzzoni en una pantalla de escritorio",
        },
      },
    },
    caseStudy: {
      gallery: [{
        src: "/resources/projects/buzzoni/desktop.webp",
        width: 1440,
        height: 900,
        alt: {
          en: "Buzzoni demonstration homepage on a desktop screen",
          it: "Pagina dimostrativa di Buzzoni su uno schermo desktop",
          es: "Página de demostración de Buzzoni en una pantalla de escritorio",
        },
      }, {
        src: "/resources/projects/buzzoni/mobile.webp",
        width: 540,
        height: 900,
        alt: {
          en: "Buzzoni demonstration homepage on a mobile screen",
          it: "Pagina dimostrativa di Buzzoni su uno schermo mobile",
          es: "Página de demostración de Buzzoni en una pantalla móvil",
        },
      }],
      galleryLayout: "centered",
    },
  },
  {
    slug: "ecommerce",
    image: "/resources/img/ecommerce.png",
    imageWidth: 1440,
    imageHeight: 720,
    category: "frontend",
    technologies: ["HTML", "CSS", "JavaScript modules", "JSON", "localStorage"],
    demoHref: "/demos/ecommerce/index.html",
    featured: false,
    visuals: {
      cover: conceptImage("ecommerce/commerce-cover", {
        en: "Headphones, camera, phone and watch arranged in a studio",
        it: "Cuffie, fotocamera, telefono e orologio disposti in studio",
        es: "Auriculares, cámara, teléfono y reloj dispuestos en un estudio",
      }),
    },
  },
  {
    slug: "business-site",
    image: "/resources/img/responsive-business.png",
    imageWidth: 854,
    imageHeight: 427,
    category: "business",
    technologies: ["HTML", "CSS", "JavaScript"],
    demoHref: "/demos/business-site/business.html",
    featured: false,
    visuals: {
      cover: conceptImage("business-site/cojones-cover", {
        en: "A cappuccino with latte art surrounded by coffee beans",
        it: "Un cappuccino con latte art circondato da chicchi di caffè",
        es: "Un capuchino con arte de leche rodeado de granos de café",
      }, false, "65% center"),
    },
  },
  {
    slug: "responsive-club",
    image: "/resources/img/responsive-club.png",
    imageWidth: 880,
    imageHeight: 440,
    category: "business",
    technologies: ["HTML", "CSS", "JavaScript"],
    demoHref: "/demos/responsive-club/club.html",
    featured: false,
    visuals: {
      cover: conceptImage("responsive-club/buddy-cover", {
        en: "A golf ball and club on a green in warm morning light",
        it: "Una pallina e una mazza da golf sul green nella luce del mattino",
        es: "Una pelota y un palo de golf sobre el césped con luz de mañana",
      }, false, "58% center"),
    },
  },
  {
    slug: "colmar-academy",
    image: "/resources/img/colmar-academy.png",
    imageWidth: 924,
    imageHeight: 462,
    category: "frontend",
    technologies: ["HTML", "CSS"],
    demoHref: "/demos/capstone_colmar/colmar-academy.html",
    featured: false,
    visuals: {
      cover: conceptImage("colmar-academy/colmar-cover", {
        en: "A sunlit library and sweeping staircase",
        it: "Una biblioteca illuminata dal sole e una scala curvilinea",
        es: "Una biblioteca iluminada por el sol y una escalera curva",
      }),
    },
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
    visuals: {
      cover: conceptImage("website-guide/spectrum-cover", {
        en: "Colorful translucent geometric forms",
        it: "Forme geometriche traslucide e colorate",
        es: "Formas geométricas translúcidas y coloridas",
      }),
    },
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
    visuals: {
      cover: conceptImage("phrase-generator/inspire-cover", {
        en: "A fortune cookie and a blank paper ribbon among warm orange shapes",
        it: "Un biscotto della fortuna e un nastro di carta tra forme arancioni",
        es: "Una galleta de la fortuna y una cinta de papel entre formas anaranjadas",
      }),
    },
  },
] as const satisfies readonly ProjectDefinition[];

export type ProjectSlug = (typeof projects)[number]["slug"];
export type Project = Omit<ProjectDefinition, "slug"> & { slug: ProjectSlug };

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getProjectCover(project: Project): ProjectDisplayImage {
  return project.visuals?.cover ?? {
    src: project.image,
    width: project.imageWidth,
    height: project.imageHeight,
  };
}

export function getProjectFeaturedCover(project: Project): ProjectDisplayImage {
  if (project.visuals?.featured) return project.visuals.featured;
  if (project.portraitImage) {
    return { ...getProjectCover(project), src: project.portraitImage };
  }
  return getProjectCover(project);
}

export function getProjectHero(project: Project): ProjectDisplayImage {
  return project.visuals?.hero ?? {
    src: project.image,
    width: project.imageWidth,
    height: project.imageHeight,
  };
}
