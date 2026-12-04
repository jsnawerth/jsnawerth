import type { Locale } from "@/i18n/routing";

export type AboutMilestone = { year: string; title: string; description: string };
type AboutCopy = {
  eyebrow: string;
  title: string;
  tags: string;
  intro: string;
  introMore: string;
  portraitAlt: string;
  journeyEyebrow: string;
  journeyTitle: string;
  journey: string;
  journeyMore: string;
  timelineEyebrow: string;
  timelineTitle: string;
  timelineLabel: string;
  timelineNote: string;
  milestones: AboutMilestone[];
  experienceEyebrow: string;
  experienceTitle: string;
  experience: { title: string; description: string }[];
  internationalEyebrow: string;
  internationalTitle: string;
  international: string;
  places: { name: string; description: string }[];
  languagesTitle: string;
  languages: { name: string; level: string }[];
  cvEyebrow: string;
  cvTitle: string;
  cvDescription: string;
  cvView: string;
  cvDownload: string;
  cvLanguage: string;
  cvPreview: string;
  cvUnavailable: string;
  cvOpenNewTab: string;
};

export const aboutCopy: Record<Locale, AboutCopy> = {
  en: {
    eyebrow: "About me",
    title: "Beyond the code.",
    tags: "Full-stack development · Creative technology · Based in Italy",
    portraitAlt: "Portrait of Jerry Nawerth",
    intro: "I'm Jerry Nawerth, a developer based in Italy with a multidisciplinary background and a genuine curiosity for technology.",
    introMore: "My path into development hasn't been conventional. It has been shaped by creativity, teaching, international experiences and a desire to understand how things work.",
    journeyEyebrow: "The journey",
    journeyTitle: "Not a straight line. A continuous journey.",
    journey: "My interest in technology began with experiments in HTML, then grew through digital publishing, an early Android game and hands-on technical support.",
    journeyMore: "Alongside development, dance instruction, team leadership, hospitality and working internationally have shaped how I listen, collaborate and approach a problem.",
    timelineEyebrow: "A timeline",
    timelineTitle: "Learning by doing.",
    timelineLabel: "Development timeline",
    timelineNote: "Dates are approximate.",
    milestones: [
      { year: "2012", title: "The beginning", description: "Early experiments with HTML and the structure of websites." },
      { year: "2018", title: "Digital publishing", description: "Exploring WordPress and publishing websites." },
      { year: "2020", title: "Application development", description: "Developing and publishing an early Android game." },
      { year: "2022", title: "IT support", description: "Beginning remote technical assistance, software troubleshooting and device configuration." },
      { year: "2023–2024", title: "Formal studies", description: "Studying full-stack engineering through Codecademy." },
      { year: "2025–2026", title: "Modern development", description: "Building with React and Next.js, including independent full-stack applications and business websites." },
    ],
    experienceEyebrow: "Beyond development",
    experienceTitle: "Experience beyond the screen.",
    experience: [
      { title: "Technology & IT support", description: "Remote assistance, software troubleshooting and device configuration." },
      { title: "Leadership & teamwork", description: "Coordinating entertainment teams and collaborating in international working environments." },
      { title: "Teaching & communication", description: "Dance instruction, adapting teaching approaches and communicating complex concepts." },
      { title: "Hospitality & customer experience", description: "Understanding people's needs and maintaining professional standards in demanding environments." },
    ],
    internationalEyebrow: "Across borders",
    internationalTitle: "A wider perspective.",
    international: "Different places and languages have shaped the way I work and connect with people.",
    places: [
      { name: "Ecuador", description: "Country of origin" },
      { name: "Italy", description: "Home and professional base" },
      { name: "Greece", description: "Previous professional experience" },
    ],
    languagesTitle: "Languages",
    languages: [
      { name: "Spanish", level: "Native" },
      { name: "Italian", level: "C1" },
      { name: "English", level: "C1" },
      { name: "Greek", level: "B2 spoken; lower reading and writing proficiency" },
    ],
    cvEyebrow: "Looking ahead",
    cvTitle: "The next chapter.",
    cvDescription: "Explore my professional experience, technical background and qualifications in more detail.",
    cvView: "View CV",
    cvDownload: "Download PDF",
    cvLanguage: "CV language",
    cvPreview: "First page of the CV",
    cvUnavailable: "The CV is currently unavailable.",
    cvOpenNewTab: "opens in a new tab",
  },
  it: {
    eyebrow: "Chi sono",
    title: "Oltre il codice.",
    tags: "Sviluppo full stack · Tecnologia creativa · In Italia",
    portraitAlt: "Ritratto di Jerry Nawerth",
    intro: "Sono Jerry Nawerth, sviluppatore in Italia, con un percorso multidisciplinare e una sincera curiosità per la tecnologia.",
    introMore: "Il mio percorso nello sviluppo non è stato convenzionale: è cresciuto tra creatività, insegnamento, esperienze internazionali e il desiderio di capire come funzionano le cose.",
    journeyEyebrow: "Il percorso",
    journeyTitle: "Non una linea retta. Un percorso continuo.",
    journey: "L'interesse per la tecnologia è iniziato con i primi esperimenti in HTML, per poi crescere attraverso l'editoria digitale, un primo gioco Android e l'assistenza tecnica.",
    journeyMore:
      "Accanto allo sviluppo, l'insegnamento della danza, il coordinamento di team, l'ospitalità e il lavoro in contesti internazionali hanno plasmato il mio modo di ascoltare, collaborare e affrontare i problemi.",
    timelineEyebrow: "Le tappe",
    timelineTitle: "Imparare facendo.",
    timelineLabel: "Cronologia dello sviluppo",
    timelineNote: "Le date sono indicative.",
    milestones: [
      { year: "2012", title: "L'inizio", description: "I primi esperimenti con HTML e la struttura dei siti web." },
      { year: "2018", title: "Editoria digitale", description: "Esplorazione di WordPress e pubblicazione di siti web." },
      { year: "2020", title: "Sviluppo di applicazioni", description: "Sviluppo e pubblicazione di un primo gioco Android." },
      { year: "2022", title: "Supporto IT", description: "Inizio dell'assistenza tecnica remota, della risoluzione di problemi software e della configurazione dei dispositivi." },
      { year: "2023–2024", title: "Formazione", description: "Studi di full-stack engineering su Codecademy." },
      { year: "2025–2026", title: "Sviluppo moderno", description: "Progetti con React e Next.js, tra applicazioni full stack indipendenti e siti web per attività." },
    ],
    experienceEyebrow: "Oltre lo sviluppo",
    experienceTitle: "Esperienze oltre lo schermo.",
    experience: [
      { title: "Tecnologia e supporto IT", description: "Assistenza remota, risoluzione di problemi software e configurazione dei dispositivi." },
      { title: "Leadership e lavoro di squadra", description: "Coordinamento di team di animazione e collaborazione in contesti lavorativi internazionali." },
      { title: "Insegnamento e comunicazione", description: "Insegnamento della danza, adattamento dei metodi e comunicazione di concetti complessi." },
      { title: "Ospitalità ed esperienza del cliente", description: "Comprendere le esigenze delle persone e mantenere standard professionali in ambienti impegnativi." },
    ],
    internationalEyebrow: "Oltre i confini",
    internationalTitle: "Una prospettiva più ampia.",
    international: "Luoghi e lingue diverse hanno influenzato il mio modo di lavorare e di entrare in relazione con le persone.",
    places: [
      { name: "Ecuador", description: "Paese d'origine" },
      { name: "Italia", description: "Casa e base professionale" },
      { name: "Grecia", description: "Precedente esperienza professionale" },
    ],
    languagesTitle: "Lingue",
    languages: [
      { name: "Spagnolo", level: "Madrelingua" },
      { name: "Italiano", level: "C1" },
      { name: "Inglese", level: "C1" },
      { name: "Greco", level: "B2 orale; lettura e scrittura a un livello inferiore" },
    ],
    cvEyebrow: "Guardando avanti",
    cvTitle: "Il prossimo capitolo.",
    cvDescription: "Scopri più nel dettaglio la mia esperienza professionale, le competenze tecniche e la formazione.",
    cvView: "Visualizza CV",
    cvDownload: "Scarica PDF",
    cvLanguage: "Lingua del CV",
    cvPreview: "Prima pagina del CV",
    cvUnavailable: "Il CV non è attualmente disponibile.",
    cvOpenNewTab: "si apre in una nuova scheda",
  },
  es: {
    eyebrow: "Sobre mí",
    title: "Más allá del código.",
    tags: "Desarrollo full stack · Tecnología creativa · En Italia",
    portraitAlt: "Retrato de Jerry Nawerth",
    intro: "Soy Jerry Nawerth, desarrollador en Italia, con una trayectoria multidisciplinar y una curiosidad genuina por la tecnología.",
    introMore: "Mi camino hacia el desarrollo no ha sido convencional. Lo han marcado la creatividad, la enseñanza, las experiencias internacionales y el deseo de entender cómo funcionan las cosas.",
    journeyEyebrow: "El recorrido",
    journeyTitle: "No una línea recta. Un camino continuo.",
    journey: "Mi interés por la tecnología empezó con experimentos en HTML y creció con la publicación digital, un primer juego para Android y el soporte técnico.",
    journeyMore:
      "Junto al desarrollo, la enseñanza de danza, la coordinación de equipos, la hostelería y el trabajo internacional han influido en mi forma de escuchar, colaborar y afrontar problemas.",
    timelineEyebrow: "Las etapas",
    timelineTitle: "Aprender haciendo.",
    timelineLabel: "Cronología de desarrollo",
    timelineNote: "Las fechas son aproximadas.",
    milestones: [
      { year: "2012", title: "El comienzo", description: "Primeros experimentos con HTML y la estructura de sitios web." },
      { year: "2018", title: "Publicación digital", description: "Exploración de WordPress y publicación de sitios web." },
      { year: "2020", title: "Desarrollo de aplicaciones", description: "Desarrollo y publicación de un primer juego para Android." },
      { year: "2022", title: "Soporte IT", description: "Inicio de la asistencia técnica remota, la resolución de problemas de software y la configuración de dispositivos." },
      { year: "2023–2024", title: "Formación", description: "Estudios de ingeniería full stack en Codecademy." },
      { year: "2025–2026", title: "Desarrollo moderno", description: "Proyectos con React y Next.js, incluidas aplicaciones full stack independientes y webs para negocios." },
    ],
    experienceEyebrow: "Más allá del desarrollo",
    experienceTitle: "Experiencia más allá de la pantalla.",
    experience: [
      { title: "Tecnología y soporte IT", description: "Asistencia remota, solución de problemas de software y configuración de dispositivos." },
      { title: "Liderazgo y trabajo en equipo", description: "Coordinación de equipos de animación y colaboración en entornos laborales internacionales." },
      { title: "Enseñanza y comunicación", description: "Enseñanza de danza, adaptación de métodos y comunicación de conceptos complejos." },
      { title: "Hostelería y atención al cliente", description: "Comprender las necesidades de las personas y mantener estándares profesionales en entornos exigentes." },
    ],
    internationalEyebrow: "Más allá de las fronteras",
    internationalTitle: "Una perspectiva más amplia.",
    international: "Distintos lugares e idiomas han marcado mi forma de trabajar y conectar con las personas.",
    places: [
      { name: "Ecuador", description: "País de origen" },
      { name: "Italia", description: "Hogar y base profesional" },
      { name: "Grecia", description: "Experiencia profesional anterior" },
    ],
    languagesTitle: "Idiomas",
    languages: [
      { name: "Español", level: "Nativo" },
      { name: "Italiano", level: "C1" },
      { name: "Inglés", level: "C1" },
      { name: "Griego", level: "B2 oral; lectura y escritura a un nivel inferior" },
    ],
    cvEyebrow: "Mirando al futuro",
    cvTitle: "El próximo capítulo.",
    cvDescription: "Conoce con más detalle mi experiencia profesional, mis conocimientos técnicos y mi formación.",
    cvView: "Ver CV",
    cvDownload: "Descargar PDF",
    cvLanguage: "Idioma del CV",
    cvPreview: "Primera página del CV",
    cvUnavailable: "El CV no está disponible en este momento.",
    cvOpenNewTab: "se abre en una pestaña nueva",
  },
};
