export type ProjectCategory = "frontend" | "business" | "fullstack";

export type ProjectCaseStudyImageLayout = "wide" | "centered" | "pair" | "comparison" | "asymmetric" | "sequence" | "image-left" | "image-right";

export type ProjectCaseStudyImage = {
  src: string;
  width: number;
  height: number;
  alt: Record<"en" | "it" | "es", string>;
  caption?: Record<"en" | "it" | "es", string>;
};

export type ProjectCaseStudySectionVisual = {
  layout: ProjectCaseStudyImageLayout;
  images: readonly ProjectCaseStudyImage[];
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
  sectionVisuals?: Readonly<Record<string, ProjectCaseStudySectionVisual>>;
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

function conceptImage(src: string, alt: ProjectVisual["alt"], portrait = false, objectPosition?: string): ProjectVisual {
  return {
    src: `/resources/img/projects/${src}.webp`,
    width: portrait ? 1086 : 1774,
    height: portrait ? 1448 : 887,
    alt,
    objectPosition,
  };
}

function editorialImage(directory: string, filename: string, alt: ProjectCaseStudyImage["alt"]): ProjectCaseStudyImage {
  return {
    src: `/resources/img/projects/${directory}/${filename}.webp`,
    width: 1774,
    height: 887,
    alt,
  };
}

function sectionVisual(layout: ProjectCaseStudyImageLayout, ...images: ProjectCaseStudyImage[]): ProjectCaseStudySectionVisual {
  return { layout, images };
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
      featured: conceptImage(
        "ritmo-academy/ritmo-featured",
        {
          en: "A dancing couple in dramatic violet light",
          it: "Una coppia di ballerini illuminata da luce viola",
          es: "Una pareja de bailarines bajo luz violeta",
        },
        true,
      ),
      hero: {
        src: "/resources/img/projects/ritmo-academy/ritmo-hero-desktop.webp",
        width: 1774,
        height: 887,
        alt: {
          en: "Ritmo Academy public homepage on a desktop screen",
          it: "Pagina pubblica di Ritmo Academy su uno schermo desktop",
          es: "Página pública de Ritmo Academy en una pantalla de escritorio",
        },
      },
    },
    caseStudy: {
      sectionVisuals: {
        platform: sectionVisual(
          "image-right",
          editorialImage("ritmo-academy", "ritmo-desktop-mockup", {
            en: "Ritmo Academy platform overview and student dashboard",
            it: "Panoramica della piattaforma Ritmo Academy e dashboard dello studente",
            es: "Vista general de Ritmo Academy y panel del estudiante",
          }),
        ),
        student: sectionVisual(
          "pair",
          editorialImage("ritmo-academy", "ritmo-mobile-mockup", {
            en: "Ritmo Academy mobile learning experience",
            it: "Esperienza di apprendimento mobile di Ritmo Academy",
            es: "Experiencia de aprendizaje móvil de Ritmo Academy",
          }),
          editorialImage("ritmo-academy", "ritmo-access-subscription", {
            en: "Account access and subscription options for Ritmo Academy",
            it: "Accesso all'account e opzioni di abbonamento di Ritmo Academy",
            es: "Acceso a la cuenta y opciones de suscripción de Ritmo Academy",
          }),
        ),
        classes: sectionVisual(
          "wide",
          editorialImage("ritmo-academy", "ritmo-classes-responsive", {
            en: "Dance class library and content discovery across screens",
            it: "Libreria di lezioni di danza e scoperta dei contenuti su più schermi",
            es: "Biblioteca de clases de baile y descubrimiento de contenido en varias pantallas",
          }),
        ),
        programs: sectionVisual(
          "image-left",
          editorialImage("ritmo-academy", "ritmo-programs-editorial", {
            en: "Structured dance learning programs",
            it: "Programmi strutturati per imparare la danza",
            es: "Programas estructurados de aprendizaje de baile",
          }),
        ),
        journey: sectionVisual(
          "wide",
          editorialImage("ritmo-academy", "ritmo-learning-journey", {
            en: "Dance styles and progressive learning journey",
            it: "Stili di danza e percorso di apprendimento progressivo",
            es: "Estilos de baile y recorrido de aprendizaje progresivo",
          }),
        ),
      },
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
      featured: conceptImage(
        "il-glicine/glicine-featured",
        {
          en: "Pastries and cappuccino beneath wisteria flowers",
          it: "Dolci e cappuccino sotto fiori di glicine",
          es: "Dulces y capuchino bajo flores de glicina",
        },
        true,
      ),
      hero: {
        src: "/resources/img/projects/il-glicine/glicine-hero-desktop.webp",
        width: 1774,
        height: 887,
        alt: {
          en: "Il Glicine demonstration homepage on a desktop screen",
          it: "Pagina dimostrativa di Il Glicine su uno schermo desktop",
          es: "Página de demostración de Il Glicine en una pantalla de escritorio",
        },
      },
    },
    caseStudy: {
      sectionVisuals: {
        identity: sectionVisual(
          "pair",
          editorialImage("il-glicine", "glicine-desktop-mockup", {
            en: "Il Glicine digital storefront and homepage",
            it: "Vetrina digitale e homepage de Il Glicine",
            es: "Escaparate digital e inicio de Il Glicine",
          }),
          editorialImage("il-glicine", "glicine-editorial", {
            en: "Il Glicine visual identity and editorial direction",
            it: "Identità visiva e direzione editoriale de Il Glicine",
            es: "Identidad visual y dirección editorial de Il Glicine",
          }),
        ),
        menu: sectionVisual(
          "pair",
          editorialImage("il-glicine", "glicine-menu-experience", {
            en: "Desktop digital menu organized for browsing",
            it: "Menù digitale desktop organizzato per la consultazione",
            es: "Menú digital de escritorio organizado para explorar",
          }),
          editorialImage("il-glicine", "glicine-mobile-menu", {
            en: "Responsive mobile digital menu",
            it: "Menù digitale responsive su mobile",
            es: "Menú digital adaptable para móvil",
          }),
        ),
        products: sectionVisual(
          "pair",
          editorialImage("il-glicine", "glicine-signature-product", {
            en: "Signature artisan pastry presentation",
            it: "Presentazione di una specialità di pasticceria artigianale",
            es: "Presentación de una especialidad de pastelería artesanal",
          }),
          editorialImage("il-glicine", "glicine-mobile-editorial", {
            en: "Mobile presentation of pastry specialties and product stories",
            it: "Presentazione mobile delle specialità e delle storie dei prodotti",
            es: "Presentación móvil de especialidades e historias de producto",
          }),
        ),
        visit: sectionVisual(
          "pair",
          editorialImage("il-glicine", "glicine-visit-and-contact", {
            en: "Business information, location and contact details",
            it: "Informazioni, posizione e contatti dell'attività",
            es: "Información del negocio, ubicación y contacto",
          }),
          editorialImage("il-glicine", "glicine-mobile-mockup", {
            en: "Il Glicine mobile browsing and navigation",
            it: "Navigazione mobile de Il Glicine",
            es: "Navegación móvil de Il Glicine",
          }),
        ),
        responsive: sectionVisual(
          "wide",
          editorialImage("il-glicine", "glicine-responsive", {
            en: "Il Glicine homepage presented on desktop and mobile",
            it: "Homepage de Il Glicine su desktop e mobile",
            es: "Página de Il Glicine en escritorio y móvil",
          }),
        ),
      },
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
      cover: conceptImage(
        "buzzoni/buzzoni-cover",
        {
          en: "Engine components in a dimly lit automotive workshop",
          it: "Componenti di un motore in un'officina dalle luci soffuse",
          es: "Componentes de un motor en un taller con luz tenue",
        },
        false,
        "65% center",
      ),
      featured: conceptImage(
        "buzzoni/buzzoni-featured",
        {
          en: "A red brake caliper and ventilated brake disc",
          it: "Una pinza freno rossa e un disco ventilato",
          es: "Una pinza de freno roja y un disco ventilado",
        },
        true,
      ),
      hero: {
        src: "/resources/img/projects/buzzoni/buzzoni-hero-desktop.webp",
        width: 1774,
        height: 887,
        alt: {
          en: "Buzzoni demonstration homepage on a desktop screen",
          it: "Pagina dimostrativa di Buzzoni su uno schermo desktop",
          es: "Página de demostración de Buzzoni en una pantalla de escritorio",
        },
      },
    },
    caseStudy: {
      sectionVisuals: {
        workshop: sectionVisual(
          "pair",
          editorialImage("buzzoni", "buzzoni-desktop-mockup", {
            en: "Buzzoni workshop website and service introduction",
            it: "Sito dell'officina Buzzoni e presentazione dei servizi",
            es: "Sitio del taller Buzzoni y presentación de servicios",
          }),
          editorialImage("buzzoni", "buzzoni-editorial", {
            en: "Workshop identity and visual direction",
            it: "Identità dell'officina e direzione visiva",
            es: "Identidad del taller y dirección visual",
          }),
        ),
        services: sectionVisual(
          "image-right",
          editorialImage("buzzoni", "buzzoni-services-responsive", {
            en: "Automotive workshop services presented responsively",
            it: "Servizi dell'officina automobilistica presentati in modo responsive",
            es: "Servicios del taller presentados de forma adaptable",
          }),
        ),
        contact: sectionVisual(
          "pair",
          editorialImage("buzzoni", "buzzoni-mobile-mockup", {
            en: "Buzzoni website on a mobile screen",
            it: "Sito Buzzoni su uno schermo mobile",
            es: "Sitio de Buzzoni en una pantalla móvil",
          }),
          editorialImage("buzzoni", "buzzoni-contact-responsive", {
            en: "Workshop contact information across screen sizes",
            it: "Contatti dell'officina su schermi di diverse dimensioni",
            es: "Información de contacto del taller en distintos tamaños de pantalla",
          }),
        ),
      },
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
      hero: {
        src: "/resources/img/projects/ecommerce/commerce-hero-desktop.webp",
        width: 1774,
        height: 887,
        alt: {
          en: "Commerce storefront displayed in a desktop mockup",
          it: "Vetrina Commerce mostrata in un mockup desktop",
          es: "Tienda Commerce presentada en un mockup de escritorio",
        },
      },
    },
    caseStudy: {
      sectionVisuals: {
        discovery: sectionVisual(
          "pair",
          editorialImage("ecommerce", "commerce-desktop-mockup", {
            en: "Commerce storefront and product catalog",
            it: "Vetrina Commerce e catalogo dei prodotti",
            es: "Tienda Commerce y catálogo de productos",
          }),
          editorialImage("ecommerce", "commerce-editorial", {
            en: "Product discovery and storefront visual direction",
            it: "Scoperta dei prodotti e direzione visiva della vetrina",
            es: "Descubrimiento de productos y dirección visual de la tienda",
          }),
        ),
        browsing: sectionVisual(
          "pair",
          editorialImage("ecommerce", "commerce-responsive", {
            en: "Responsive product catalog presentation",
            it: "Presentazione responsive del catalogo prodotti",
            es: "Presentación adaptable del catálogo de productos",
          }),
          editorialImage("ecommerce", "commerce-mobile-mockup", {
            en: "Commerce catalog browsing on mobile",
            it: "Esplorazione del catalogo Commerce su mobile",
            es: "Navegación por el catálogo Commerce en móvil",
          }),
        ),
        cart: sectionVisual(
          "image-right",
          editorialImage("ecommerce", "commerce-cart-experience", {
            en: "Shopping cart controls and item management",
            it: "Controlli del carrello e gestione degli articoli",
            es: "Controles del carrito y gestión de productos",
          }),
        ),
        checkout: sectionVisual(
          "pair",
          editorialImage("ecommerce", "commerce-checkout-responsive", {
            en: "Responsive simulated checkout form",
            it: "Modulo responsive per il checkout simulato",
            es: "Formulario adaptable de pago simulado",
          }),
          editorialImage("ecommerce", "commerce-order-confirmation", {
            en: "Simulated order completion confirmation",
            it: "Conferma del completamento dell'ordine simulato",
            es: "Confirmación de finalización del pedido simulado",
          }),
        ),
      },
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
      cover: conceptImage(
        "business-site/cojones-cover",
        {
          en: "A cappuccino with latte art surrounded by coffee beans",
          it: "Un cappuccino con latte art circondato da chicchi di caffè",
          es: "Un capuchino con arte de leche rodeado de granos de café",
        },
        false,
        "65% center",
      ),
      hero: {
        src: "/resources/img/projects/business-site/cojones-hero-desktop.webp",
        width: 1774,
        height: 887,
        alt: {
          en: "Cojones café website presented on a desktop screen",
          it: "Sito della caffetteria Cojones presentato su uno schermo desktop",
          es: "Sitio de la cafetería Cojones presentado en una pantalla de escritorio",
        },
      },
    },
    caseStudy: {
      sectionVisuals: {
        identity: sectionVisual(
          "pair",
          editorialImage("business-site", "cojones-desktop-mockup", {
            en: "Cojones café website and homepage",
            it: "Sito e homepage della caffetteria Cojones",
            es: "Sitio y página de inicio de la cafetería Cojones",
          }),
          editorialImage("business-site", "cojones-editorial", {
            en: "Cojones visual identity and content organization",
            it: "Identità visiva e organizzazione dei contenuti di Cojones",
            es: "Identidad visual y organización de contenidos de Cojones",
          }),
        ),
        responsive: sectionVisual(
          "pair",
          editorialImage("business-site", "cojones-responsive", {
            en: "Cojones responsive website structure",
            it: "Struttura responsive del sito Cojones",
            es: "Estructura adaptable del sitio Cojones",
          }),
          editorialImage("business-site", "cojones-mobile-mockup", {
            en: "Cojones café website on mobile",
            it: "Sito della caffetteria Cojones su mobile",
            es: "Sitio de la cafetería Cojones en móvil",
          }),
        ),
        products: sectionVisual(
          "wide",
          editorialImage("business-site", "cojones-products-responsive", {
            en: "Coffee and café products across screen sizes",
            it: "Caffè e prodotti della caffetteria su schermi diversi",
            es: "Café y productos de la cafetería en distintos tamaños de pantalla",
          }),
        ),
        team: sectionVisual(
          "image-left",
          editorialImage("business-site", "cojones-team-responsive", {
            en: "Cojones café team presentation",
            it: "Presentazione del team della caffetteria Cojones",
            es: "Presentación del equipo de la cafetería Cojones",
          }),
        ),
        contact: sectionVisual(
          "wide",
          editorialImage("business-site", "cojones-contact-responsive", {
            en: "Cojones contact form layout across devices",
            it: "Layout del modulo di contatto Cojones su più dispositivi",
            es: "Diseño del formulario de contacto Cojones en varios dispositivos",
          }),
        ),
      },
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
      cover: conceptImage(
        "responsive-club/buddy-cover",
        {
          en: "A golf ball and club on a green in warm morning light",
          it: "Una pallina e una mazza da golf sul green nella luce del mattino",
          es: "Una pelota y un palo de golf sobre el césped con luz de mañana",
        },
        false,
        "58% center",
      ),
      hero: {
        src: "/resources/img/projects/responsive-club/buddy-hero-desktop.webp",
        width: 1774,
        height: 887,
        alt: {
          en: "Buddy Golf Club website presented on a desktop screen",
          it: "Sito del Buddy Golf Club presentato su uno schermo desktop",
          es: "Sitio del Buddy Golf Club presentado en una pantalla de escritorio",
        },
      },
    },
    caseStudy: {
      sectionVisuals: {
        club: sectionVisual(
          "pair",
          editorialImage("responsive-club", "buddy-desktop-mockup", {
            en: "Buddy Golf Club website introduction",
            it: "Presentazione del sito Buddy Golf Club",
            es: "Presentación del sitio Buddy Golf Club",
          }),
          editorialImage("responsive-club", "buddy-editorial", {
            en: "Buddy Golf Club visual identity and page direction",
            it: "Identità visiva e direzione delle pagine del Buddy Golf Club",
            es: "Identidad visual y dirección de páginas de Buddy Golf Club",
          }),
        ),
        responsive: sectionVisual(
          "pair",
          editorialImage("responsive-club", "buddy-responsive", {
            en: "Buddy Golf Club website across desktop and mobile",
            it: "Sito Buddy Golf Club su desktop e mobile",
            es: "Sitio Buddy Golf Club en escritorio y móvil",
          }),
          editorialImage("responsive-club", "buddy-mobile-mockup", {
            en: "Buddy Golf Club website browsing on mobile",
            it: "Navigazione mobile del sito Buddy Golf Club",
            es: "Navegación móvil del sitio Buddy Golf Club",
          }),
        ),
        stay: sectionVisual(
          "pair",
          editorialImage("responsive-club", "buddy-course-accommodation", {
            en: "Golf course and accommodation information",
            it: "Informazioni sul campo da golf e sull'alloggio",
            es: "Información del campo de golf y alojamiento",
          }),
          editorialImage("responsive-club", "buddy-dining-leisure-events", {
            en: "Dining, leisure and events at the club",
            it: "Ristorazione, relax ed eventi del club",
            es: "Gastronomía, ocio y eventos del club",
          }),
        ),
        details: sectionVisual(
          "wide",
          editorialImage("responsive-club", "buddy-testimonial-footer", {
            en: "Member testimonial and website footer navigation",
            it: "Testimonianza e navigazione del footer del sito",
            es: "Testimonio y navegación del pie de página",
          }),
        ),
      },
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
      hero: {
        src: "/resources/img/projects/colmar-academy/colmar-hero-desktop.webp",
        width: 1774,
        height: 887,
        alt: {
          en: "Colmar Academy educational website on a desktop screen",
          it: "Sito educativo Colmar Academy su uno schermo desktop",
          es: "Sitio educativo Colmar Academy en una pantalla de escritorio",
        },
      },
    },
    caseStudy: {
      sectionVisuals: {
        campus: sectionVisual(
          "pair",
          editorialImage("colmar-academy", "colmar-desktop-mockup", {
            en: "Colmar Academy campus and educational website",
            it: "Campus e sito educativo di Colmar Academy",
            es: "Campus y sitio educativo de Colmar Academy",
          }),
          editorialImage("colmar-academy", "colmar-editorial", {
            en: "Colmar Academy visual hierarchy and content structure",
            it: "Gerarchia visiva e struttura dei contenuti di Colmar Academy",
            es: "Jerarquía visual y estructura de contenidos de Colmar Academy",
          }),
        ),
        responsive: sectionVisual(
          "pair",
          editorialImage("colmar-academy", "colmar-responsive", {
            en: "Colmar Academy responsive page structure",
            it: "Struttura responsive delle pagine di Colmar Academy",
            es: "Estructura adaptable de Colmar Academy",
          }),
          editorialImage("colmar-academy", "colmar-mobile-mockup", {
            en: "Colmar Academy on a mobile screen",
            it: "Colmar Academy su uno schermo mobile",
            es: "Colmar Academy en una pantalla móvil",
          }),
        ),
        courses: sectionVisual(
          "image-right",
          editorialImage("colmar-academy", "colmar-courses-responsive", {
            en: "Course categories and educational content presentation",
            it: "Categorie dei corsi e presentazione dei contenuti didattici",
            es: "Categorías de cursos y presentación de contenido educativo",
          }),
        ),
      },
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
      hero: {
        src: "/resources/img/projects/website-guide/spectrum-hero-desktop.webp",
        width: 1774,
        height: 887,
        alt: {
          en: "Spectrum web style guide displayed on a desktop screen",
          it: "Guida di stile web Spectrum mostrata su uno schermo desktop",
          es: "Guía de estilo web Spectrum presentada en una pantalla de escritorio",
        },
      },
    },
    caseStudy: {
      sectionVisuals: {
        system: sectionVisual(
          "pair",
          editorialImage("website-guide", "spectrum-desktop-mockup", {
            en: "Spectrum web style guide and design-system introduction",
            it: "Guida di stile web Spectrum e introduzione al design system",
            es: "Guía de estilo web Spectrum e introducción al sistema de diseño",
          }),
          editorialImage("website-guide", "spectrum-editorial", {
            en: "Spectrum visual system overview",
            it: "Panoramica del sistema visivo Spectrum",
            es: "Vista general del sistema visual Spectrum",
          }),
        ),
        responsive: sectionVisual(
          "pair",
          editorialImage("website-guide", "spectrum-responsive", {
            en: "Spectrum style guide across desktop and mobile",
            it: "Guida Spectrum su desktop e mobile",
            es: "Guía Spectrum en escritorio y móvil",
          }),
          editorialImage("website-guide", "spectrum-mobile-mockup", {
            en: "Spectrum design references on a mobile screen",
            it: "Riferimenti di design Spectrum su uno schermo mobile",
            es: "Referencias de diseño Spectrum en una pantalla móvil",
          }),
        ),
        color: sectionVisual(
          "pair",
          editorialImage("website-guide", "spectrum-theme-comparison", {
            en: "Spectrum light and dark theme comparison",
            it: "Confronto tra i temi chiaro e scuro di Spectrum",
            es: "Comparación de temas claro y oscuro de Spectrum",
          }),
          editorialImage("website-guide", "spectrum-gradients-responsive", {
            en: "Gradient specimens and color controls across screens",
            it: "Esempi di gradienti e controlli colore su più schermi",
            es: "Muestras de degradados y controles de color en varias pantallas",
          }),
        ),
        type: sectionVisual(
          "pair",
          editorialImage("website-guide", "spectrum-typography-responsive", {
            en: "Font families and typography specimens",
            it: "Famiglie di caratteri e campioni tipografici",
            es: "Familias tipográficas y muestras de texto",
          }),
          editorialImage("website-guide", "spectrum-text-styles", {
            en: "Typographic hierarchy and text styles",
            it: "Gerarchia tipografica e stili del testo",
            es: "Jerarquía tipográfica y estilos de texto",
          }),
        ),
      },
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
      hero: {
        src: "/resources/img/projects/phrase-generator/inspire-hero-desktop.webp",
        width: 1774,
        height: 887,
        alt: {
          en: "Inspire phrase generator displayed on a desktop screen",
          it: "Generatore di frasi Inspire mostrato su uno schermo desktop",
          es: "Generador de frases Inspire presentado en una pantalla de escritorio",
        },
      },
    },
    caseStudy: {
      sectionVisuals: {
        experiment: sectionVisual(
          "pair",
          editorialImage("phrase-generator", "inspire-desktop-mockup", {
            en: "Inspire phrase generator project introduction",
            it: "Presentazione del progetto generatore di frasi Inspire",
            es: "Presentación del proyecto generador de frases Inspire",
          }),
          editorialImage("phrase-generator", "inspire-editorial", {
            en: "Inspire visual presentation and interface direction",
            it: "Presentazione visiva e direzione dell'interfaccia Inspire",
            es: "Presentación visual y dirección de interfaz de Inspire",
          }),
        ),
        responsive: sectionVisual(
          "pair",
          editorialImage("phrase-generator", "inspire-responsive", {
            en: "Inspire interface across desktop and mobile",
            it: "Interfaccia Inspire su desktop e mobile",
            es: "Interfaz Inspire en escritorio y móvil",
          }),
          editorialImage("phrase-generator", "inspire-mobile-mockup", {
            en: "Inspire phrase generator on a mobile screen",
            it: "Generatore di frasi Inspire su uno schermo mobile",
            es: "Generador de frases Inspire en una pantalla móvil",
          }),
        ),
        generator: sectionVisual(
          "wide",
          editorialImage("phrase-generator", "inspire-generator-detail", {
            en: "Random number, snack suggestion and quote generator interface",
            it: "Interfaccia con numero casuale, suggerimento di snack e citazione",
            es: "Interfaz de número aleatorio, sugerencia de aperitivo y cita",
          }),
        ),
      },
    },
  },
] as const satisfies readonly ProjectDefinition[];

export type ProjectSlug = (typeof projects)[number]["slug"];
export type Project = Omit<ProjectDefinition, "slug"> & { slug: ProjectSlug };

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getProjectCover(project: Project): ProjectDisplayImage {
  return (
    project.visuals?.cover ?? {
      src: project.image,
      width: project.imageWidth,
      height: project.imageHeight,
    }
  );
}

export function getProjectFeaturedCover(project: Project): ProjectDisplayImage {
  if (project.visuals?.featured) return project.visuals.featured;
  if (project.portraitImage) {
    return { ...getProjectCover(project), src: project.portraitImage };
  }
  return getProjectCover(project);
}

export function getProjectHero(project: Project): ProjectDisplayImage {
  return (
    project.visuals?.hero ?? {
      src: project.image,
      width: project.imageWidth,
      height: project.imageHeight,
    }
  );
}
