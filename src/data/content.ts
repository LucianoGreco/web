export type NavItem = {
  label: string
  href: string
}

export const navItems: NavItem[] = [
  { label: 'Sobre mí', href: '#sobre-mi' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Habilidades', href: '#habilidades' },
  { label: 'Experiencia', href: '#experiencia' },
  { label: 'Formación', href: '#formacion' },
  { label: 'Contacto', href: '#contacto' },
]

export const contact = {
  name: 'Luciano Gabriel Greco',
  displayName: 'Luciano Greco',
  role: 'Desarrollador Full Stack',
  availability: 'Disponible para roles y proyectos',
  email: 'grecolucianogabriel@gmail.com',
  phoneDisplay: '+54 260 433 1727',
  whatsapp: 'https://wa.me/5492604331727',
  location: 'San Rafael, Mendoza, Argentina',
  github: 'https://github.com/LucianoGreco',
  linkedin: 'https://www.linkedin.com/in/luchogrecodevelopers',
  cv: '/cv/Luciano_Greco_Desarrollador.pdf',
}

export function mailtoLink(subject = 'Contacto desde el portfolio') {
  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}`
}

export function whatsappLink(
  message = 'Hola Luciano, vi tu portfolio y me gustaría contactarte.',
) {
  return `${contact.whatsapp}?text=${encodeURIComponent(message)}`
}

export const heroStats = [
  { value: '+4', label: 'años como desarrollador' },
  { value: '1.568', label: 'horas de formación' },
  { value: '6', label: 'proyectos publicados' },
  { value: '500+', label: 'suites de tests en LucIA' },
]

export type Portrait = {
  src: string
  alt: string
  width: number
  height: number
}

export const portrait: Portrait = {
  src: '/luciano-greco.jpg',
  alt: 'Luciano Greco, desarrollador Full Stack',
  width: 1086,
  height: 1448,
}

export type PrincipleIcon = 'target' | 'layers' | 'sparkles'

export const principles: {
  icon: PrincipleIcon
  title: string
  text: string
}[] = [
  {
    icon: 'target',
    title: 'Entiendo el negocio',
    text: 'Más de 8 años gestionando un comercio propio me enseñaron a mirar el problema antes que el código.',
  },
  {
    icon: 'layers',
    title: 'Construyo de punta a punta',
    text: 'Interfaz, API, base de datos, despliegue y mantenimiento. Me hago cargo del ciclo completo.',
  },
  {
    icon: 'sparkles',
    title: 'Automatizo con IA',
    text: 'Integro LLMs y agentes en productos reales, no en demos: LucIA gestiona un e-commerce en producción.',
  },
]

export type SkillIcon =
  | 'layout'
  | 'server'
  | 'database'
  | 'sparkles'
  | 'cloud'
  | 'shield'

export const skillGroups: {
  icon: SkillIcon
  title: string
  items: string[]
}[] = [
  {
    icon: 'layout',
    title: 'Frontend',
    items: [
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Tailwind',
      'Vite',
      'SASS',
      'Figma',
    ],
  },
  {
    icon: 'server',
    title: 'Backend',
    items: [
      'Python',
      'FastAPI',
      'Java',
      'Spring Boot',
      'API REST',
      'WebSockets',
      'JWT / OAuth',
      'Pydantic',
    ],
  },
  {
    icon: 'database',
    title: 'Bases de datos',
    items: ['SQL', 'SQLite', 'MongoDB', 'Redis', 'Modelado DER', 'ORM'],
  },
  {
    icon: 'sparkles',
    title: 'IA y automatización',
    items: [
      'LLMs (Groq, Claude, OpenAI)',
      'Agentes autónomos',
      'n8n',
      'Playwright',
      'Claude Code',
    ],
  },
  {
    icon: 'cloud',
    title: 'Infraestructura y DevOps',
    items: [
      'Docker',
      'Vercel',
      'Cloudflare',
      'GitHub Actions',
      'Git',
      'CI/CD',
      'Bash / PowerShell',
    ],
  },
  {
    icon: 'shield',
    title: 'Testing y metodologías',
    items: [
      'pytest',
      'JUnit',
      'Testing ágil',
      'Scrum',
      'Kanban',
      'ADRs',
      'Code Review',
    ],
  },
]

export type ProjectVisual =
  | 'lucia'
  | 'ferreluc'
  | 'kos'
  | 'megamadera'
  | 'barberia'
  | 'inmobiliaria'
  | 'cafeteria'

export type ProjectLink = {
  label: string
  href: string
  kind: 'live' | 'repo'
}

export type ProjectStatusTone = 'live' | 'wip' | 'soon'

export type Project = {
  id: string
  name: string
  domain?: string
  category: string
  status?: string
  statusTone?: ProjectStatusTone
  description: string
  highlights: string[]
  stack: string[]
  metrics?: { value: string; label: string }[]
  links: ProjectLink[]
  note?: string
  noteCta?: { label: string; href: string }
  preview?: string
  visual: ProjectVisual
  featured?: boolean
  flip?: boolean
}

export const projects: Project[] = [
  {
    id: 'lucia',
    name: 'LucIA — La fábrica de agentes',
    domain: 'lucia.ferreluc.ar',
    category: 'Proyecto propio · IA aplicada',
    status: 'En producción',
    statusTone: 'live',
    description:
      'Plataforma multi-tenant de agentes de IA que automatiza el e-commerce de Ferreluc: catálogo, stock, precios, atención al cliente y marketing. Diseñada y desarrollada de punta a punta.',
    highlights: [
      'Pipeline multi-agente con memoria persistente y ~196 skills modulares.',
      'Backend FastAPI con 457 endpoints y un e-commerce de 124 endpoints.',
      '17 automatizaciones n8n para publicar en redes y recuperar carritos.',
      '500+ suites de tests, CI en GitHub Actions y 11 ADRs documentados.',
    ],
    stack: [
      'Python',
      'FastAPI',
      'React',
      'Vite',
      'SQLite',
      'Redis',
      'n8n',
      'Docker',
      'MercadoPago',
    ],
    metrics: [
      { value: '457', label: 'endpoints REST' },
      { value: '~196', label: 'skills de agentes' },
      { value: '17', label: 'workflows n8n' },
      { value: '500+', label: 'suites de tests' },
    ],
    links: [
      { label: 'Ver LucIA', href: 'https://lucia.ferreluc.ar/', kind: 'live' },
    ],
    note: 'Acceso restringido: solo usuarios autorizados.',
    noteCta: { label: 'Pedir una demo', href: mailtoLink('Demo de LucIA') },
    visual: 'lucia',
    featured: true,
  },
  {
    id: 'ferreluc',
    name: 'Ferreluc.ar',
    domain: 'ferreluc.ar',
    category: 'Cliente real · E-commerce',
    status: 'En producción',
    statusTone: 'live',
    description:
      'Sitio institucional y tienda online de Ferretería Ferreluc. Diseñado, desarrollado y mantenido de punta a punta, con integración al catálogo y stock de LucIA.',
    highlights: [
      'Next.js, TypeScript y Tailwind desplegado en Vercel con dominio propio.',
      'SSG/ISR con revalidación por webhook y SEO técnico.',
      'Checkout con MercadoPago y login de clientes con Google.',
      'Chatbot de atención y backend expuesto de forma segura con Cloudflare Tunnel.',
    ],
    stack: [
      'Next.js',
      'TypeScript',
      'Tailwind',
      'Vercel',
      'Cloudflare',
      'MercadoPago',
      'SEO',
    ],
    links: [
      { label: 'Visitar ferreluc.ar', href: 'https://ferreluc.ar/', kind: 'live' },
    ],
    preview: '/proyectos/ferreluc.jpg',
    visual: 'ferreluc',
    featured: true,
    flip: true,
  },
  {
    id: 'kos',
    name: 'KOS Coffee Sport',
    domain: 'landing-qpi3.vercel.app',
    category: 'Cliente · Landing + catálogo',
    status: 'En producción',
    statusTone: 'live',
    description:
      'Sitio para KOS Coffee Sport, el café de ciclistas de San Rafael: manifiesto de marca, servicios, espacio comunitario y catálogo de equipamiento con consultas por WhatsApp.',
    highlights: [
      'Landing con identidad de marca, secciones de servicios y comunidad.',
      'Catálogo de equipamiento y productos con consulta directa por WhatsApp.',
      'Publicado en Vercel y adaptado a mobile.',
    ],
    stack: ['Landing page', 'Catálogo', 'WhatsApp', 'Vercel'],
    links: [
      {
        label: 'Visitar KOS Coffee Sport',
        href: 'https://landing-qpi3.vercel.app/',
        kind: 'live',
      },
    ],
    preview: '/proyectos/kos.jpg',
    visual: 'kos',
  },
  {
    id: 'megamadera',
    name: 'Megamadera',
    domain: 'frontend-megamadera.vercel.app',
    category: 'Cliente · Comercio',
    status: 'Frontend online',
    statusTone: 'wip',
    description:
      'Sitio para un comercio de melaminas MDF, vinilos decorativos y productos para la construcción. El frontend ya está publicado; la integración con el backend está en curso.',
    highlights: [
      'Frontend desarrollado a medida y desplegado en Vercel.',
      'Catálogo orientado a mostrador y consultas de productos.',
      'Integración con backend pendiente de publicación.',
    ],
    stack: ['Frontend', 'Backend', 'Vercel'],
    links: [
      {
        label: 'Ver frontend MegaMadera',
        href: 'https://frontend-megamadera.vercel.app/',
        kind: 'live',
      },
    ],
    preview: '/proyectos/megamadera.jpg',
    visual: 'megamadera',
  },
  {
    id: 'barberia',
    name: 'Barbería Pablo Joel Mederos',
    domain: 'poly-barberia.vercel.app',
    category: 'Cliente · Landing + reservas',
    status: 'En producción',
    statusTone: 'live',
    description:
      'Landing para barbero profesional en San Rafael: servicios y precios, galería de trabajos, testimonios, ubicación y reserva de turnos con confirmación por WhatsApp.',
    highlights: [
      'Reserva de turnos por servicio, fecha y horario con envío a WhatsApp.',
      'Galería de trabajos, servicios, testimonios y ubicación.',
      'Diseño responsive con foco en conversión local.',
    ],
    stack: ['Landing page', 'Reservas', 'WhatsApp', 'Vercel'],
    links: [
      {
        label: 'Visitar la barbería',
        href: 'https://poly-barberia.vercel.app/',
        kind: 'live',
      },
    ],
    preview: '/proyectos/barberia.jpg',
    visual: 'barberia',
  },
  {
    id: 'inmobiliaria',
    name: 'Jacobo Ortiz Inmobiliaria',
    domain: 'innmobiliaria-jacobo-ortiz-oxn6.vercel.app',
    category: 'Cliente · Sitio inmobiliario',
    status: 'En producción',
    statusTone: 'live',
    description:
      'Sitio para Jacobo Ortiz Desarrollos Inmobiliarios, empresa familiar de San Rafael: propiedades y vehículos con filtros, servicios, ubicación y consultas por WhatsApp.',
    highlights: [
      'Buscador de propiedades por operación, tipo, precio y ambientes.',
      'Secciones de vehículos, servicios, tasaciones y administración.',
      'Consultas y publicación de inmuebles derivadas a WhatsApp.',
    ],
    stack: ['Sitio web', 'Catálogo', 'Filtros', 'WhatsApp', 'Vercel'],
    links: [
      {
        label: 'Visitar Jacobo Ortiz',
        href: 'https://innmobiliaria-jacobo-ortiz-oxn6.vercel.app/',
        kind: 'live',
      },
    ],
    preview: '/proyectos/inmobiliaria.jpg',
    visual: 'inmobiliaria',
  },
  {
    id: 'cafeteria',
    name: 'Landing para cafetería',
    category: 'Landing page',
    status: 'Pendiente de publicación',
    statusTone: 'soon',
    description:
      'Landing page para una cafetería, con diseño y desarrollo frontend orientado a presentar el local y sus productos.',
    highlights: ['Diseño responsive y enfoque visual.', 'Desarrollo frontend a medida.'],
    stack: ['Landing page', 'Diseño web'],
    links: [],
    visual: 'cafeteria',
  },
]

export const experience = [
  {
    role: 'Desarrollador Web',
    company: 'Freelance · Proyectos propios y para clientes',
    period: '+4 años · Actualidad',
    summary:
      'Diseño y desarrollo aplicaciones web completas, desde la idea hasta la publicación y el mantenimiento.',
    bullets: [
      'Desarrollé ferreluc.ar, sitio institucional y tienda online en producción para Ferretería Ferreluc.',
      'Creé LucIA, plataforma multi-tenant de agentes de IA que automatiza catálogo, stock, atención al cliente y marketing.',
      'Desarrollé sitios y landings en producción para KOS Coffee Sport, Pablo Joel Mederos, Jacobo Ortiz Inmobiliaria y Megamadera.',
    ],
    tags: ['React', 'Next.js', 'Python', 'FastAPI'],
  },
  {
    role: 'Atención al público, ventas y gestión comercial',
    company: 'Ferretería Ferreluc · San Rafael',
    period: '+8 años',
    summary:
      'Gestión integral de un comercio propio, con foco en la transformación digital del negocio.',
    bullets: [
      'Compras, proveedores, control de stock, redes sociales y trámites impositivos.',
      'Desarrollo y mantenimiento del sitio web y la tienda online de la empresa.',
    ],
    tags: ['Gestión comercial', 'E-commerce'],
  },
  {
    role: 'Sitios remotos · régimen 21x7',
    company: 'Minera VALE · Potasio Río Colorado',
    period: '5 años',
    summary:
      'Trabajo en sitio remoto para Compass Group, Sodexo y CRC, en logística, depósito y mantenimiento eléctrico.',
    bullets: [
      'Depósito y lavandería (Compass Group), depósito (Sodexo) y mantenimiento eléctrico en subestación (CRC).',
      'Experiencia en contextos exigentes que fortaleció autonomía, responsabilidad y resolución bajo presión.',
    ],
    tags: ['Trabajo en campo', 'Mantenimiento eléctrico'],
  },
]

export const education = [
  {
    title: 'Desarrollador Full Stack',
    institution: 'Digital House',
    period: 'Oct. 2023',
    detail:
      'Certificación Professional Developer (Certified Tech Developer) · 1.568 horas. Frontend, backend, bases de datos, infraestructura, testing y metodologías ágiles.',
  },
  {
    title: 'Tecnicatura Superior en Higiene, Seguridad y Ambiente',
    institution: 'IES 9-012 San Rafael en Informática',
    period: 'Cursada hasta 2° año',
    detail: 'Formación complementaria en seguridad e higiene industrial.',
  },
  {
    title: 'Educación Secundaria',
    institution: 'Escuela Luis Federico Leloir',
    period: '2009',
    detail: 'Secundario completo.',
  },
]

export type Certification = {
  title: string
  org: string
  date: string
  detail: string
  image: string
  alt: string
}

export const certifications: Certification[] = [
  {
    title: 'Professional Developer',
    org: 'Digital House',
    date: 'Oct. 2023',
    detail: 'Certified Tech Developer · 1.568 horas',
    image: '/certificaciones/digital-house-professional-developer.jpg',
    alt: 'Certificado Professional Developer de Digital House a nombre de Luciano Greco',
  },
  {
    title: 'Aprende Programación en Java',
    org: 'Udemy',
    date: 'Dic. 2022',
    detail: 'De básico a avanzado · 56 horas',
    image: '/certificaciones/udemy-java.png',
    alt: 'Certificado del curso Aprende Programación en Java de Udemy',
  },
  {
    title: 'Introducción a Git y GitHub',
    org: 'TodoCode Academy',
    date: 'Oct. 2022',
    detail: 'Control de versiones y trabajo colaborativo',
    image: '/certificaciones/todocode-git-github.png',
    alt: 'Certificado de Introducción a Git y GitHub de TodoCode Academy',
  },
]
