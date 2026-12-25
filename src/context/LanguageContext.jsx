import { createContext, useContext, useState } from 'react'

// ─── Traducciones ────────────────────────────────────────────────────────────
export const translations = {
  es: {
    // Header / nav
    nav: {
      home: 'Inicio',
      about: 'Sobre mí',
      skills: 'Skills',
      projects: 'Proyectos',
      contact: 'Contacto',
    },

    // Hero
    hero: {
      available: 'Disponible para proyectos',
      greeting: 'Hola, soy',
      description:
        'Ingeniero de software de 30 años apasionado por la inteligencia artificial, la ingeniería backend y la creación de soluciones de software inteligentes.',
      cta_projects: 'Ver proyectos',
      cta_contact: 'Contactar',
      badge_stack_label: 'Core Stack',
      badge_stack_value: 'OpenAI + LangChain',
      badge_exp_label: 'Especialidad',
      badge_exp_value: 'IA & Backend',
      scroll: 'Scroll',
      roles: [
        'Aplicaciones impulsadas por IA',
        'Integración de LLMs y APIs de IA',
        'Desarrollador Backend',
        'Arquitectura de APIs & Microservicios',
      ],
    },

    // About
    about: {
      tag: '<sobre_mi />',
      title: 'Quién soy',
      p1: 'Soy <strong>Masato</strong>, un ingeniero de software de 30 años apasionado por la <accent>inteligencia artificial</accent>, la ingeniería backend y la creación de soluciones de software inteligentes.',
      p2: 'Me especializo en desarrollar aplicaciones impulsadas por IA, integrar tecnologías modernas de IA en flujos de trabajo empresariales y diseñar sistemas confiables del lado del servidor.',
      stats: [
        { value: '8+', label: 'Proyectos reales' },
        { value: '10+', label: 'Tecnologías backend' },
        { value: '30', label: 'Años de edad' },
        { value: '100%', label: 'Dedicación' },
      ],
      highlights: [
        { title: 'Aplicaciones impulsadas por IA', description: 'Creación de aplicaciones inteligentes que utilizan IA para resolver problemas reales.' },
        { title: 'Integración de IA', description: 'Integración de LLMs, APIs de IA y capacidades de machine learning en software existente.' },
        { title: 'Automatización con IA', description: 'Creación de flujos de trabajo inteligentes que reducen el trabajo manual y mejoran la eficiencia empresarial.' },
        { title: 'Software personalizado', description: 'Desarrollo de aplicaciones y sistemas adaptados a necesidades específicas de negocio.' },
        { title: 'Ingeniería Backend', description: 'Diseño de APIs escalables, aplicaciones del lado del servidor y arquitecturas de sistemas.' },
        { title: 'Desarrollo Web', description: 'Creación de sitios web modernos y aplicaciones web full-stack.' },
      ],
    },

    // Skills
    skills: {
      tag: '<mis_skills />',
      title: 'Stack Tecnológico',
      more: '// Y muchas más tecnologías & herramientas',
      explorer_title: 'EXPLORADOR',
      workspace_name: 'masato-tech-stack',
      open_files: 'ARCHIVOS ABIERTOS',
      copy_code: 'Copiar código',
      copied: '¡Copiado!',
      tech_specs: 'Ficha Técnica',
      runtime_info: 'Especialidad en producción',
      expand_all: 'Expandir todo',
      collapse_all: 'Colapsar todo',
      view_code: 'Ver código',
      categories: ['Backend & Servidores', 'Bases de Datos & Cloud', 'Herramientas & DevOps', 'Frontend & UI'],
    },

    // Projects
    projects: {
      tag: '<proyectos />',
      title: 'Proyectos',
      see_details: 'Ver más detalles',
      features_label: 'Funcionalidades & Arquitectura',
      tech_label: 'Tecnologías',
      see_project: 'Ver proyecto',
      items: [
        {
          subtitle: 'Sistema Web con Gestión de Datos & CRUD',
          description:
            'Plataforma web desarrollada para la exhibición y comercialización de arte al óleo. Cuenta con una arquitectura backend completa: autenticación con roles, CRUD administrativo de obras, reporte analítico de popularidad y métricas estadísticas.',
          tag: 'Web & Backend',
          features: [
            'API de gestión de contenidos y obras',
            'Panel de administración con CRUD seguro',
            'Sistema de autenticación y roles de usuario',
            'Gráficas estadísticas de rendimiento',
            'Métricas y reporte de popularidad',
          ],
        },
        {
          subtitle: 'Aplicación Móvil & Procesamiento Inteligente',
          description:
            'Aplicación integral para la gestión, transformación y análisis de documentos. Integra servicios de procesamiento backend e Inteligencia Artificial para resumir y traducir archivos PDF en tiempo real.',
          tag: 'Mobile & AI Services',
          features: [
            'Conversor y procesamiento de archivos a PDF',
            'Compresión y optimización de documentos',
            'Unión de PDFs y gestión de notas',
            'Servicios de IA para resumen de documentos',
            'Traducción automática mediante IA',
          ],
        },
      ],
    },

    // Contact
    contact: {
      tag: '<contacto />',
      title: 'Hablemos',
      subtitle: '¿Tienes un proyecto en mente o buscas un desarrollador backend para tu equipo? No dudes en escribirme.',
      location_label: 'Ubicación',
      location: 'Hokkaido, Japón 🇯🇵',
      socials_label: 'Redes sociales',
      available_title: 'Disponible para trabajar',
      available_sub: 'Backend Developer / Full-Stack',
      form: {
        name: 'Nombre',
        name_placeholder: 'Tu nombre',
        email: 'Email',
        email_placeholder: 'tu@email.com',
        message: 'Mensaje',
        message_placeholder: 'Cuéntame sobre tu proyecto o propuesta...',
        send: 'Enviar mensaje',
        sending: 'Enviando...',
        sent: '✓ Abriendo tu aplicación de correo...',
        error: 'No se pudo abrir el correo. Escríbeme a coltonjameson0911@gmail.com',
        direct_hint: 'Responderé a tu correo en menos de 24 horas.',
      },
    },

    // Footer
    footer: {
      nav_label: 'Navegación',
      social_label: 'Redes',
      tagline: 'Desarrollador Backend & Ciberseguridad. Construyendo sistemas escalables, seguros y eficientes.',
      copyright: 'Todos los derechos reservados.',
      made_with: 'Hecho con',
      in: 'en Ecuador',
    },
  },

  // ─── ENGLISH ───────────────────────────────────────────────────────────────
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      contact: 'Contact',
    },
    hero: {
      available: 'Available for projects',
      greeting: "Hi, I'm",
      description:
        'A 30-year-old software engineer passionate about artificial intelligence, backend engineering, and building intelligent software solutions.',
      cta_projects: 'View projects',
      cta_contact: 'Contact me',
      badge_stack_label: 'Core Stack',
      badge_stack_value: 'OpenAI + LangChain',
      badge_exp_label: 'Specialty',
      badge_exp_value: 'AI & Backend',
      scroll: 'Scroll',
      roles: [
        'AI-Powered Applications',
        'LLM & AI API Integration',
        'Backend Developer',
        'API & Microservices Architecture',
      ],
    },
    about: {
      tag: '<about_me />',
      title: 'Who I am',
      p1: 'I am <strong>Masato</strong>, a 30-year-old software engineer passionate about <accent>artificial intelligence</accent>, backend engineering, and building intelligent software solutions.',
      p2: 'I specialize in developing AI-powered applications, integrating modern AI technologies into business workflows, and designing reliable server-side systems.',
      stats: [
        { value: '8+', label: 'Real projects' },
        { value: '10+', label: 'Backend technologies' },
        { value: '30', label: 'Years old' },
        { value: '100%', label: 'Dedication' },
      ],
      highlights: [
        { title: 'AI-Powered Applications', description: 'Building intelligent applications that use AI to solve real-world problems.' },
        { title: 'AI Integration', description: 'Integrating LLMs, AI APIs, and machine learning capabilities into existing software.' },
        { title: 'AI Automation', description: 'Creating intelligent workflows that reduce manual work and improve business efficiency.' },
        { title: 'Custom Software Development', description: 'Building tailored applications and systems around specific business needs.' },
        { title: 'Backend Engineering', description: 'Designing scalable APIs, server-side applications, and system architectures.' },
        { title: 'Web Development', description: 'Developing modern websites and full-stack web applications.' },
      ],
    },
    skills: {
      tag: '<my_skills />',
      title: 'Tech Stack',
      more: '// And many more technologies & tools',
      explorer_title: 'EXPLORER',
      workspace_name: 'masato-tech-stack',
      open_files: 'OPEN EDITORS',
      copy_code: 'Copy code',
      copied: 'Copied!',
      tech_specs: 'Tech Overview',
      runtime_info: 'Production specialty',
      expand_all: 'Expand all',
      collapse_all: 'Collapse all',
      view_code: 'View code',
      categories: ['Backend & Servers', 'Databases & Cloud', 'Tools & DevOps', 'Frontend & UI'],
    },
    projects: {
      tag: '<projects />',
      title: 'Projects',
      see_details: 'See more details',
      features_label: 'Features & Architecture',
      tech_label: 'Technologies',
      see_project: 'View project',
      items: [
        {
          subtitle: 'Web System with Data Management & CRUD',
          description:
            'Web platform engineered for fine art showcase and commerce. Built with a complete backend architecture: role-based auth, secure admin CRUD for artwork, analytical popularity reports, and performance charts.',
          tag: 'Web & Backend',
          features: [
            'Content and artwork management API',
            'Secure administrative CRUD panel',
            'User authentication & role-based access',
            'Statistical performance charts',
            'Popularity & analytics reporting',
          ],
        },
        {
          subtitle: 'Mobile Application & Smart Services',
          description:
            'Comprehensive document management and processing solution. Integrates backend file workflows and AI pipelines to summarize and translate PDF documents in real time.',
          tag: 'Mobile & AI Services',
          features: [
            'File-to-PDF conversion and pipeline',
            'Document compression & optimization',
            'PDF merging and note annotations',
            'AI services for document summarization',
            'Real-time automated AI translation',
          ],
        },
      ],
    },
    contact: {
      tag: '<contact />',
      title: "Let's Talk",
      subtitle: 'Have a project in mind or looking for a backend developer for your engineering team? Feel free to reach out.',
      location_label: 'Location',
      location: 'Hokkaido, Japan 🇯🇵',
      socials_label: 'Social networks',
      available_title: 'Available for work',
      available_sub: 'Backend Developer / Full-Stack',
      form: {
        name: 'Name',
        name_placeholder: 'Your name',
        email: 'Email',
        email_placeholder: 'you@email.com',
        message: 'Message',
        message_placeholder: 'Tell me about your project or proposal...',
        send: 'Send message',
        sending: 'Sending...',
        sent: '✓ Opening your email application...',
        error: 'Could not open email. Email me at coltonjameson0911@gmail.com',
        direct_hint: "I'll reply to your email in less than 24 hours.",
      },
    },
    footer: {
      nav_label: 'Navigation',
      social_label: 'Social',
      tagline: 'Backend Developer & Cybersecurity. Engineering scalable, secure, and resilient systems.',
      copyright: 'All rights reserved.',
      made_with: 'Made with',
      in: 'in Ecuador',
    },
  },

}

// ─── Context ────────────────────────────────────────────────────────────────
const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en')
  const t = translations[lang]
  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLang() {
  return useContext(LanguageContext)
}
