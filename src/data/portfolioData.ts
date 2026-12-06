export type Language = 'es' | 'en';

export type ProjectCategory = 'fullstack' | 'frontend' | 'redesigns' | 'systems';

export interface SubProjectLink {
  name: string;
  description: Record<Language, string>;
  url: string;
}

export interface ProjectItem {
  id: string;
  featured?: boolean;
  category: ProjectCategory;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  description: Record<Language, string>;
  highlights: Record<Language, string[]>;
  stack: string[];
  githubUrl: string;
  secondaryGithubUrl?: string;
  secondaryGithubLabel?: Record<Language, string>;
  liveUrl?: string;
  subProjects?: SubProjectLink[];
  year: string;
}

export interface SkillGroup {
  id: string;
  label: Record<Language, string>;
  items: string[];
}

export interface EducationItem {
  degree: Record<Language, string>;
  institution: string;
  year: string;
  badge: Record<Language, string>;
  details: Record<Language, string>;
}

export const PROFILE = {
  name: 'Lautaro Agustín Tevez',
  shortName: 'Lautaro Tevez',
  role: {
    es: 'Desarrollador Web Full Stack',
    en: 'Full Stack Web Developer',
  },
  location: 'Villa Real, CABA, Argentina',
  phone: '+11 5128 807',
  email: 'tevezlautaro07@gmail.com',
  github: 'https://github.com/Saturno0',
  githubHandle: '@Saturno0',
  linkedin: 'https://www.linkedin.com/in/lautaro-tevez-433676358',
};

export const UI_COPY = {
  nav: {
    about: { es: 'Sobre mí', en: 'About' },
    experience: { es: 'Experiencia', en: 'Experience' },
    projects: { es: 'Proyectos', en: 'Projects' },
    skills: { es: 'Habilidades', en: 'Skills' },
    education: { es: 'Educación', en: 'Education' },
    contact: { es: 'Contacto', en: 'Contact' },
    hireMe: { es: 'Contactar', en: 'Get in Touch' },
  },
  hero: {
    status: {
      es: 'Disponible para proyectos y posiciones Full Stack',
      en: 'Available for Full Stack roles & projects',
    },
    headlinePrefix: {
      es: 'Construyendo aplicaciones web',
      en: 'Building modern, scalable',
    },
    headlineAccent: {
      es: 'modernas, seguras y escalables.',
      en: 'and secure web applications.',
    },
    summary: {
      es: 'Desarrollador Web Full Stack proactivo y de aprendizaje rápido, con sólida formación técnica y enfoque en la resolución de problemas. Especializado en React, TypeScript, Node.js, Express, MongoDB y arquitectura cloud con AWS S3 y Firebase.',
      en: 'Proactive, fast-learning Full Stack Web Developer with strong problem-solving and teamwork skills. Focused on building modern, efficient, and scalable web applications with React, TypeScript, Node.js, Express, MongoDB, AWS S3, and Firebase.',
    },
    ctaPrimary: { es: 'Explorar proyectos', en: 'Explore Projects' },
    ctaSecondary: { es: 'Imprimir / Guardar CV', en: 'Print / Save CV' },
    metrics: [
      { value: '12+', label: { es: 'Proyectos en producción y GitHub', en: 'Live & GitHub Projects' } },
      { value: 'UTN', label: { es: 'Diplomatura Full Stack 2025', en: 'Full Stack Diploma 2025' } },
      { value: 'B2 First', label: { es: 'Inglés Avanzado', en: 'Advanced English' } },
    ],
  },
  about: {
    eyebrow: { es: 'PERFIL PROFESIONAL', en: 'PROFESSIONAL PROFILE' },
    title: {
      es: 'Código limpio, arquitectura sólida y foco en producto real',
      en: 'Clean architecture, security-first APIs, and production delivery',
    },
    paragraphs: {
      es: [
        'Soy Técnico en Informática egresado de la Escuela Técnica N° 35 "Ing. Eduardo Latzina" y graduado de la Diplomatura en Programación Web Full Stack de la Universidad Tecnológica Nacional (UTN).',
        'Me enfoco en transformar ideas o sitios desactualizados en productos digitales rápidos, responsivos y listos para producción, cuidando tanto la experiencia visual de la interfaz como la seguridad de la API, la validación de datos y el despliegue en la nube.',
      ],
      en: [
        'I am an IT Technician graduated from Escuela Técnica N° 35 "Ing. Eduardo Latzina" and holder of a Full Stack Web Programming Diploma from Universidad Tecnológica Nacional (UTN).',
        'I focus on turning ideas or outdated websites into fast, responsive, production-ready digital products—caring equally about interface craft, API security, data validation, and cloud deployment.',
      ],
    },
    languagesTitle: { es: 'Idiomas', en: 'Languages' },
    languages: [
      { name: { es: 'Español', en: 'Spanish' }, level: { es: 'Nativo', en: 'Native' } },
      { name: { es: 'Inglés', en: 'English' }, level: { es: 'Avanzado (B2 First)', en: 'Advanced (B2 First)' } },
    ],
    softSkillsTitle: { es: 'Aptitudes clave', en: 'Core Strengths' },
    softSkills: {
      es: ['Adaptabilidad', 'Trabajo en equipo', 'Disciplina', 'Empatía', 'Paciencia', 'Resolución de problemas'],
      en: ['Adaptability', 'Teamwork', 'Discipline', 'Empathy', 'Patience', 'Problem Solving'],
    },
  },
  experience: {
    eyebrow: { es: 'EXPERIENCIA Y PROYECTO PRINCIPAL', en: 'EXPERIENCE & FLAGSHIP BUILD' },
    title: { es: 'Experiencia Técnica', en: 'Technical Experience' },
    role: {
      es: 'Desarrollador Full Stack — Plataforma E-commerce para ropa',
      en: 'Full Stack Developer — Clothing E-Commerce Platform',
    },
    period: '2025 — 2026',
    frontendTitle: { es: 'Desarrollo Frontend', en: 'Frontend Engineering' },
    frontendBullets: {
      es: [
        'Construcción de una interfaz de usuario moderna y responsiva utilizando React, TypeScript y Vite.',
        'Enrutamiento con React Router DOM y gestión del estado global con Redux Toolkit.',
        'Carrito de compras con persistencia local, sistema de autenticación con sesión mediante JWT y panel administrativo integrando hooks personalizados.',
      ],
      en: [
        'Built a modern, responsive user interface using React, TypeScript, and Vite.',
        'Implemented client routing with React Router DOM and global state management with Redux Toolkit.',
        'Developed a locally persisted shopping cart, JWT session persistence, and a product & category admin dashboard using custom hooks.',
      ],
    },
    backendTitle: { es: 'Desarrollo Backend & Seguridad', en: 'Backend & Security' },
    backendBullets: {
      es: [
        'API RESTful escalable con Node.js, Express y MongoDB para gestión completa del catálogo (talles, colores, stock, categorías), documentada con Swagger.',
        'Hardening integral: autenticación JWT + RBAC (admin), rate limiting anti-fuerza bruta, sanitización anti-NoSQL injection, validación de URLs/ObjectIds y cabeceras Helmet.',
        'Integración con AWS S3 mediante URLs firmadas y arquitectura serverless preparada para Firebase Cloud Functions.',
      ],
      en: [
        'Created a scalable RESTful API with Node.js, Express, and MongoDB for complete catalog management (sizes, colors, stock, categories) documented with Swagger.',
        'Security hardening: JWT auth + Admin RBAC, per-route rate limiting, NoSQL injection sanitization, strict URL/ObjectId validation, and Helmet headers.',
        'Integrated AWS S3 signed URL image management and serverless deployment architecture on Firebase Cloud Functions.',
      ],
    },
  },
  projects: {
    eyebrow: { es: 'PORTAFOLIO EN GITHUB', en: 'GITHUB SHOWCASE' },
    title: { es: 'Proyectos Personales Destacados', en: 'Featured Personal Projects' },
    subtitle: {
      es: 'Selección verificada de aplicaciones full stack, rediseños web en producción y proyectos de programación extraídos directamente de mi GitHub.',
      en: 'Curated selection of full-stack platforms, production web redesigns, and engineering projects pulled directly from my GitHub.',
    },
    filters: [
      { id: 'all', label: { es: 'Todos', en: 'All' } },
      { id: 'fullstack', label: { es: 'Full Stack', en: 'Full Stack' } },
      { id: 'redesigns', label: { es: 'Rediseños Web', en: 'Web Redesigns' } },
      { id: 'frontend', label: { es: 'Frontend & UI', en: 'Frontend & UI' } },
      { id: 'systems', label: { es: 'POO & Redes', en: 'OOP & Systems' } },
    ] as const,
    liveDemo: { es: 'Demo en vivo', en: 'Live Demo' },
    sourceCode: { es: 'Repositorio', en: 'Source Code' },
    featuredBadge: { es: 'Proyecto Destacado', en: 'Featured Build' },
  },
  skills: {
    eyebrow: { es: 'STACK TECNOLÓGICO', en: 'TECH STACK' },
    title: { es: 'Habilidades Técnicas', en: 'Technical Skills' },
    subtitle: {
      es: 'Tecnologías aplicadas en proyectos reales de frontend, APIs REST, bases de datos y cloud.',
      en: 'Technologies applied across real-world frontend interfaces, REST APIs, databases, and cloud deployments.',
    },
  },
  education: {
    eyebrow: { es: 'FORMACIÓN ACADÉMICA', en: 'EDUCATION' },
    title: { es: 'Educación y Certificaciones', en: 'Education & Credentials' },
  },
  contact: {
    eyebrow: { es: 'CONTACTO DIRECTO', en: 'DIRECT CONTACT' },
    title: {
      es: '¿Trabajamos juntos en tu próximo producto?',
      en: "Let's build your next digital product.",
    },
    subtitle: {
      es: 'Estoy abierto a oportunidades como Desarrollador Web Full Stack y proyectos freelance. Podés escribirme por email, teléfono o LinkedIn.',
      en: 'Open to Full Stack Web Developer roles and freelance engineering projects. Reach out directly via email, phone, or LinkedIn.',
    },
    copyEmail: { es: 'Copiar email', en: 'Copy email' },
    copied: { es: '¡Copiado!', en: 'Copied!' },
    sendEmail: { es: 'Enviar correo', en: 'Send Email' },
    phoneLabel: { es: 'Teléfono', en: 'Phone' },
    locationLabel: { es: 'Localidad', en: 'Location' },
  },
  footer: {
    rights: {
      es: 'Diseñado y desarrollado con React, TypeScript y enfoque en seguridad.',
      en: 'Designed & engineered with React, TypeScript, and a security-first mindset.',
    },
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ecommerce-fullstack',
    featured: true,
    category: 'fullstack',
    year: '2025 — 2026',
    title: {
      es: 'E-Commerce Full Stack & API Segura en Firebase',
      en: 'Full Stack Clothing E-Commerce & Hardened Firebase API',
    },
    subtitle: {
      es: 'Tienda online completa + API REST blindada contra fallos de seguridad',
      en: 'Complete clothing store + security-hardened REST API',
    },
    description: {
      es: 'Plataforma completa de indumentaria con catálogo filtrable por categoría y búsqueda, gestión de talles y stock por color, carrito persistente, panel administrativo y envío de confirmación de órdenes por email. Backend auditado con RBAC, rate limiting, sanitización NoSQL y listo para Firebase Functions.',
      en: 'End-to-end clothing storefront featuring search & category filters, per-color stock and size variants, persistent cart, admin inventory management, and automated order emails. Backend hardened with RBAC, rate limiting, NoSQL sanitization, and Firebase Functions architecture.',
    },
    highlights: {
      es: [
        'Auth JWT + control de roles Admin (RBAC) en rutas de productos, categorías y usuarios',
        'Rate limiting anti-fuerza bruta, Helmet, CORS estricto y escape HTML en emails',
        'Procesamiento de imágenes con Sharp y URLs firmadas en AWS S3',
      ],
      en: [
        'JWT auth + Admin RBAC enforcement across product, category, and user mutations',
        'Brute-force rate limiting, Helmet headers, strict CORS, and HTML-escaped order emails',
        'Sharp image optimization with AWS S3 signed URL delivery',
      ],
    },
    stack: ['React 19', 'TypeScript', 'Redux Toolkit', 'Node.js', 'Express 5', 'MongoDB', 'AWS S3', 'Firebase', 'Swagger'],
    githubUrl: 'https://github.com/Saturno0/Frontend-Final',
    secondaryGithubUrl: 'https://github.com/Saturno0/Backend-Final',
    secondaryGithubLabel: { es: 'API Backend', en: 'Backend API' },
    liveUrl: 'https://saturno0.github.io/Frontend-Final/',
  },
  {
    id: 'redisenos-web',
    featured: true,
    category: 'redesigns',
    year: '2026',
    title: {
      es: '5 Rediseños Web Reales en Producción',
      en: '5 Production Web Redesigns — Case Studies',
    },
    subtitle: {
      es: 'Modernización integral de sitios institucionales y comerciales desplegados en Vercel',
      en: 'End-to-end modernization of 5 real businesses deployed on Vercel',
    },
    description: {
      es: 'Colección de 5 sitios web reales rediseñados desde cero con identidad visual propia, arquitectura modular en HTML5/CSS3/JS sin dependencias de compilación, diseño 100% responsive y flujos de conversión reales.',
      en: 'Collection of 5 real-world websites redesigned from scratch with distinct brand identities, zero-build modular HTML5/CSS3/JS architecture, full responsiveness, and real conversion flows.',
    },
    highlights: {
      es: [
        'ECPA: Sitio institucional de 6 páginas + formulario de Inscripción 2026',
        'Fractal Estudio: Selector técnico interactivo para 3 estudios fotográficos y cotizador WhatsApp',
        'Club APV, Kuman Club de Pádel y Tiempo de Yoga con filtros interactivos de disciplinas y horarios',
      ],
      en: [
        'ECPA: 6-page school website with interactive 2026 enrollment flow',
        'Fractal Studio: Interactive technical studio selector (166m²/130m²/36m²) & WhatsApp quoting',
        'Club APV, Kuman Padel Club & Tiempo de Yoga with discipline/schedule filters',
      ],
    },
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'UI/UX', 'Vercel'],
    githubUrl: 'https://github.com/Saturno0/redisenos-web',
    subProjects: [
      {
        name: 'ECPA',
        description: { es: 'Escuela Cristiana (6 páginas)', en: 'School Site (6 pages)' },
        url: 'https://ecpa-escuela.vercel.app/',
      },
      {
        name: 'Fractal Estudio',
        description: { es: 'Estudio fotográfico', en: 'Photography Studio' },
        url: 'https://fractal-estudio-fotografico.vercel.app/',
      },
      {
        name: 'Club APV',
        description: { es: 'Club deportivo responsive', en: 'Sports Club Portal' },
        url: 'https://club-apv-versailles.vercel.app/',
      },
      {
        name: 'Kuman Pádel',
        description: { es: 'Sedes y reservas', en: 'Padel Club & Courts' },
        url: 'https://kuman-club-padel.vercel.app/',
      },
      {
        name: 'Tiempo de Yoga',
        description: { es: 'Iyengar & horarios', en: 'Yoga & Schedules' },
        url: 'https://tiempo-de-yoga.vercel.app/',
      },
    ],
  },
  {
    id: 'blackjack-web',
    category: 'frontend',
    year: '2026',
    title: {
      es: 'Blackjack 21 — Motor OOP en TypeScript',
      en: 'Blackjack 21 — TypeScript OOP Engine',
    },
    subtitle: {
      es: 'Arquitectura desacoplada con cartas SVG y lógica de casino 3:2',
      en: 'Decoupled OOP rules engine with custom SVG cards & 3:2 payouts',
    },
    description: {
      es: 'Juego de Blackjack 21 con motor de reglas orientado a objetos en TypeScript puro desacoplado de la vista React. Incluye cartas vectoriales SVG, pago 3:2, opción de doblar apuesta, persistencia de puntaje y despliegue en Vercel.',
      en: 'Blackjack 21 web app featuring a pure TypeScript OOP game engine decoupled from the React UI layer, custom SVG vector cards, 3:2 natural payouts, double down mechanic, and persistent bankroll.',
    },
    highlights: {
      es: [
        'Separación estricta entre motor `/core` en TypeScript puro y componentes React',
        'Cartas vectoriales SVG y sistema de apuestas con persistencia en Context',
      ],
      en: [
        'Clean separation between pure TypeScript `/core` rules engine and React UI',
        'Custom SVG card rendering and persistent betting state via Context API',
      ],
    },
    stack: ['TypeScript', 'React', 'Vite', 'OOP', 'SVG', 'Vercel'],
    githubUrl: 'https://github.com/Saturno0/BlackJack-web',
    liveUrl: 'https://blackjack-web-saturno.vercel.app/',
  },
  {
    id: 'woodcraft-studio',
    category: 'fullstack',
    year: '2025',
    title: {
      es: 'WoodCraft Studio — Landing + API de Presupuestos',
      en: 'WoodCraft Studio — Commercial Landing & Quote API',
    },
    subtitle: {
      es: 'Prácticas Profesionalizantes con Express y Nodemailer',
      en: 'Commercial carpentry site with Express & Nodemailer backend',
    },
    description: {
      es: 'Landing page comercial para taller de carpintería artesanal acompañada de una API REST ligera en Node.js y Express que valida consultas y envía notificaciones automáticas al taller y confirmación al cliente mediante Nodemailer.',
      en: 'Commercial landing page for an artisan woodworking studio backed by a lightweight Node.js & Express REST API that processes quote inquiries and dispatches dual email confirmations via Nodemailer.',
    },
    highlights: {
      es: [
        'Endpoint REST `/api/contact` con validación y detección automática de entorno',
        'Envío dual de correos transaccionales (cliente y negocio) con Nodemailer',
      ],
      en: [
        'REST `/api/contact` endpoint with environment-aware API base resolution',
        'Automated dual transactional emails (owner & customer) via Nodemailer',
      ],
    },
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express', 'Nodemailer'],
    githubUrl: 'https://github.com/Saturno0/Practicas-Profesionalizantes',
    liveUrl: 'https://saturno0.github.io/Practicas-Profesionalizantes/',
  },
  {
    id: 'et-n35',
    category: 'frontend',
    year: '2025',
    title: {
      es: 'Escuela Técnica N° 35 "Ing. Eduardo Latzina"',
      en: 'Technical High School N° 35 Web Portal',
    },
    subtitle: {
      es: 'Sitio institucional desarrollado con React 19 y Vite',
      en: 'Institutional portal built with React 19 & Vite',
    },
    description: {
      es: 'Portal web institucional para la Escuela Técnica N° 35 D.E. 18 "Ing. Eduardo Latzina" con navegación multipágina en React Router y despliegue continuo en GitHub Pages.',
      en: 'Institutional web portal for Technical School N° 35 D.E. 18 "Ing. Eduardo Latzina" featuring multi-view routing with React Router and deployment on GitHub Pages.',
    },
    highlights: {
      es: [
        'Navegación SPA con React Router DOM y estructura modular en React 19',
        'Despliegue automatizado con `gh-pages`',
      ],
      en: [
        'SPA routing with React Router DOM and modular React 19 components',
        'Automated static deployment via `gh-pages`',
      ],
    },
    stack: ['React 19', 'React Router', 'JavaScript', 'Vite', 'GitHub Pages'],
    githubUrl: 'https://github.com/Saturno0/Et-N-35',
    liveUrl: 'https://saturno0.github.io/Et-N-35/',
  },
  {
    id: 'macal-estampados',
    category: 'frontend',
    year: '2025',
    title: {
      es: 'Macal Estampados — Catálogo Web',
      en: 'Macal Estampados — Storefront Catalog',
    },
    subtitle: {
      es: 'Aplicación web comercial con React, Redux Toolkit y Netlify',
      en: 'Commercial web catalog powered by React & Redux Toolkit',
    },
    description: {
      es: 'Aplicación web de catálogo y compras para emprendimiento de estampados personalizados, construida con React, Redux Toolkit, React Router y desplegada en Netlify.',
      en: 'Custom apparel printing catalog and shopping web application built with React, Redux Toolkit, and React Router, deployed live on Netlify.',
    },
    highlights: {
      es: [
        'Gestión de estado de productos y navegación de catálogo con Redux Toolkit',
        'Despliegue productivo en Netlify',
      ],
      en: [
        'Catalog browsing and state management powered by Redux Toolkit',
        'Production hosting on Netlify',
      ],
    },
    stack: ['React', 'Redux Toolkit', 'React Router', 'Vite', 'Netlify'],
    githubUrl: 'https://github.com/Saturno0/proyect_mimi',
    liveUrl: 'https://macalestampados.netlify.app/',
  },
  {
    id: 'java-oop-networks',
    category: 'systems',
    year: '2024 — 2025',
    title: {
      es: 'Snake POO & Aplicaciones en Red (Java)',
      en: 'Snake OOP & Java Networking Labs',
    },
    subtitle: {
      es: 'Programación Orientada a Objetos, concurrencia y sockets en Java',
      en: 'Object-Oriented Programming and socket networking in Java',
    },
    description: {
      es: 'Implementación del clásico Snake aplicando principios sólidos de Programación Orientada a Objetos en Java, junto con proyectos prácticos de comunicación sobre redes.',
      en: 'Classic Snake game engineered with clean Object-Oriented Programming principles in Java, alongside practical Java networking and socket communication exercises.',
    },
    highlights: {
      es: [
        'Diseño modular de entidades, colisiones y bucle de juego en Java POO',
        'Arquitectura cliente/servidor en prácticas de redes (`P-SobreRedes`)',
      ],
      en: [
        'Modular entity design, collision logic, and game loop in Java OOP',
        'Client/server socket exercises in `P-SobreRedes`',
      ],
    },
    stack: ['Java', 'OOP / POO', 'Sockets', 'Networking'],
    githubUrl: 'https://github.com/Saturno0/Snake-POO',
    secondaryGithubUrl: 'https://github.com/Saturno0/P-SobreRedes',
    secondaryGithubLabel: { es: 'Repo Redes', en: 'Networking Repo' },
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    label: { es: 'Lenguajes', en: 'Languages' },
    items: ['JavaScript (ES6+)', 'TypeScript', 'Python', 'SQL', 'Java'],
  },
  {
    id: 'frontend',
    label: { es: 'Frontend', en: 'Frontend' },
    items: ['React 19', 'Next.js', 'Vite', 'Redux Toolkit', 'React Router', 'HTML5 / CSS3'],
  },
  {
    id: 'backend',
    label: { es: 'Backend & Cloud', en: 'Backend & Cloud' },
    items: ['Node.js', 'Express', 'JWT & RBAC', 'Swagger / OpenAPI', 'Firebase Functions', 'Nodemailer'],
  },
  {
    id: 'databases',
    label: { es: 'Bases de Datos y Servicios', en: 'Databases & Services' },
    items: ['MongoDB / Mongoose', 'MySQL', 'AWS S3 (Signed URLs)', 'Git & GitHub', 'Vercel / Netlify'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: {
      es: 'Diplomatura en Programación Web Full Stack',
      en: 'Full Stack Web Programming Diploma',
    },
    institution: 'Universidad Tecnológica Nacional (UTN)',
    year: '2025',
    badge: { es: 'Finalizado en 2025', en: 'Completed 2025' },
    details: {
      es: 'Formación integral en desarrollo frontend con React/TypeScript, APIs REST con Node.js y Express, modelado en MongoDB, autenticación JWT e integración cloud.',
      en: 'Comprehensive training in React & TypeScript frontend architecture, Node.js/Express REST APIs, MongoDB modeling, JWT auth, and cloud storage integration.',
    },
  },
  {
    degree: {
      es: 'Técnico en Informática',
      en: 'IT Technician (Computer Science High School)',
    },
    institution: 'Escuela Técnica N° 35 D.E. 18 "Ing. Eduardo Latzina"',
    year: '2025',
    badge: { es: 'Finalizado en 2025', en: 'Completed 2025' },
    details: {
      es: 'Base sólida en algoritmos y estructuras de datos, programación orientada a objetos, bases de datos relacionales (SQL/MySQL), redes y prácticas profesionalizantes.',
      en: 'Strong foundation in algorithms & data structures, object-oriented programming, relational databases (SQL/MySQL), networking, and applied software practices.',
    },
  },
];
