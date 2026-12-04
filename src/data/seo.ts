import type { Locale } from "@/i18n/routing";
import type { ProjectSlug } from "@/data/projects";

type SeoCopy = {
  homeTitle: string;
  homeDescription: string;
  aboutTitle: string;
  aboutDescription: string;
  projectsTitle: string;
  projectsDescription: string;
  contactTitle: string;
  contactDescription: string;
  ritmoDescription: string;
  projectTitles: Record<ProjectSlug, string>;
};

export const seoCopy: Record<Locale, SeoCopy> = {
  en: {
    homeTitle: "Jerry Nawerth — Full-Stack Developer | JSNV",
    homeDescription: "Full-stack developer based in Italy, building responsive websites, web applications and interactive digital experiences with React, Next.js and TypeScript.",
    aboutTitle: "About Jerry Nawerth | JSNV",
    aboutDescription: "Explore Jerry Nawerth's journey in full-stack development, IT support and technical troubleshooting, and view his professional CV.",
    projectsTitle: "Web Development Projects | JSNV",
    projectsDescription: "Explore independent full-stack applications, responsive business website concepts and JavaScript projects by Jerry Nawerth.",
    contactTitle: "Contact Jerry Nawerth | JSNV",
    contactDescription: "Contact Jerry Nawerth about web development, full-stack applications and technical opportunities.",
    ritmoDescription: "Ritmo Academy is an independent online dance learning platform under development, built with Next.js, React, TypeScript and Supabase.",
    projectTitles: {
      "ritmo-academy": "Ritmo Academy — Online Dance Learning Platform",
      "il-glicine": "Il Glicine — Artisan Bakery Website Concept",
      buzzoni: "Officina Buzzoni — Workshop Website Concept",
      ecommerce: "Commerce — E-Commerce Catalog and Cart",
      "business-site": "Cojones — Responsive Café Website",
      "responsive-club": "Buddy Golf Club — Responsive Club Website",
      "colmar-academy": "Colmar Academy — Educational Website",
      "web-style-guide": "Spectrum — Interactive Website Style Guide",
      "phrase-generator": "Inspire — JavaScript Inspiration Generator",
    },
  },
  it: {
    homeTitle: "Jerry Nawerth — Sviluppatore Full Stack | JSNV",
    homeDescription: "Sviluppatore Full Stack in Italia: realizzo siti web responsive, applicazioni ed esperienze digitali interattive con React, Next.js e TypeScript.",
    aboutTitle: "Chi è Jerry Nawerth | JSNV",
    aboutDescription: "Scopri il percorso di Jerry Nawerth nello sviluppo full stack, nel supporto IT e nella risoluzione di problemi tecnici, e consulta il suo CV.",
    projectsTitle: "Progetti di sviluppo web | JSNV",
    projectsDescription: "Esplora applicazioni full stack indipendenti, concept di siti responsive per attività e progetti JavaScript di Jerry Nawerth.",
    contactTitle: "Contatta Jerry Nawerth | JSNV",
    contactDescription: "Contatta Jerry Nawerth per progetti di sviluppo web, applicazioni full stack e opportunità tecniche.",
    ritmoDescription: "Ritmo Academy è una piattaforma indipendente per imparare la danza online, in sviluppo con Next.js, React, TypeScript e Supabase.",
    projectTitles: {
      "ritmo-academy": "Ritmo Academy — Piattaforma di danza online",
      "il-glicine": "Il Glicine — Concept per una pasticceria artigianale",
      buzzoni: "Officina Buzzoni — Concept per un'officina",
      ecommerce: "Commerce — Catalogo e carrello e-commerce",
      "business-site": "Cojones — Sito responsive per una caffetteria",
      "responsive-club": "Buddy Golf Club — Sito responsive per un club",
      "colmar-academy": "Colmar Academy — Sito educativo",
      "web-style-guide": "Spectrum — Guida di stile web interattiva",
      "phrase-generator": "Inspire — Generatore di ispirazione JavaScript",
    },
  },
  es: {
    homeTitle: "Jerry Nawerth — Desarrollador Full Stack | JSNV",
    homeDescription: "Desarrollador Full Stack en Italia, dedicado a crear sitios web adaptables, aplicaciones y experiencias digitales interactivas con React, Next.js y TypeScript.",
    aboutTitle: "Sobre Jerry Nawerth | JSNV",
    aboutDescription: "Conoce la trayectoria de Jerry Nawerth en desarrollo full stack, soporte IT y resolución de problemas técnicos, y consulta su CV.",
    projectsTitle: "Proyectos de desarrollo web | JSNV",
    projectsDescription: "Explora aplicaciones full stack independientes, conceptos de sitios adaptables para negocios y proyectos JavaScript de Jerry Nawerth.",
    contactTitle: "Contacta con Jerry Nawerth | JSNV",
    contactDescription: "Contacta con Jerry Nawerth para proyectos de desarrollo web, aplicaciones full stack y oportunidades técnicas.",
    ritmoDescription: "Ritmo Academy es una plataforma independiente de aprendizaje de baile online en desarrollo con Next.js, React, TypeScript y Supabase.",
    projectTitles: {
      "ritmo-academy": "Ritmo Academy — Plataforma de baile online",
      "il-glicine": "Il Glicine — Concepto web de pastelería artesanal",
      buzzoni: "Officina Buzzoni — Concepto web para un taller",
      ecommerce: "Commerce — Catálogo y carrito de comercio electrónico",
      "business-site": "Cojones — Sitio adaptable para cafetería",
      "responsive-club": "Buddy Golf Club — Sitio adaptable para un club",
      "colmar-academy": "Colmar Academy — Sitio educativo",
      "web-style-guide": "Spectrum — Guía de estilo web interactiva",
      "phrase-generator": "Inspire — Generador de inspiración JavaScript",
    },
  },
};
