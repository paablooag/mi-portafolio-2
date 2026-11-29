// Datos bilingües de las páginas de proyecto (/proyectos y /en/proyectos).
export type Lang = 'es' | 'en';

export interface ProjectData {
  slug: string;
  title: string;
  category: string;
  longDescription: string;
  url: string;
  visitLabel: string;
  technologies: string[];
  features: string[];
  results: string[];
  challenge: string;
  solution: string;
  timeline: string;
  infoExtra: { label: string; value: string };
  resultsTitle: string;
  resultsLead: string;
  techSection: { title: string; columns: { title: string; items: string[] }[] };
  showcase?: { title: string; lead: string; items: { title: string; text: string }[] };
  seo: { title: string; description: string; tags: string[] };
  jsonLd: Record<string, unknown>;
}

export const projectsData: Record<Lang, ProjectData[]> = {
  es: [
    {
      slug: 'tu-carta-en-digital',
      title: 'Tu Carta en Digital',
      category: 'Plataforma Web',
      longDescription:
        'Tu Carta en Digital es una plataforma innovadora que permite a bares y restaurantes digitalizar sus cartas de forma gratuita. Desarrollada con las últimas tecnologías, ofrece una solución completa para modernizar la hostelería y hacerla más accesible.',
      url: 'https://tucartaendigital.es',
      visitLabel: 'Ver plataforma',
      technologies: ['Nuxt.js', 'FastAPI', 'Google Analytics', 'APIs', 'Tokens de seguridad', 'Python', 'PostgreSQL'],
      features: [
        'Digitalización de cartas en segundos',
        'Personalización completa de colores y estilo',
        'Gestión de múltiples establecimientos desde una cuenta',
        'Actualización de precios y platos al instante',
        'Integración con Google Analytics',
        'Sistema de tokens para gestión segura',
        'Panel de administración intuitivo',
        'Soporte para múltiples idiomas',
        'Exportación de cartas en PDF',
        'Sistema de respaldo automático',
      ],
      results: [
        'Ahorro de costes para establecimientos',
        'Modernización de la experiencia del cliente',
        'Hostelería más accesible y digital',
        'Gestión centralizada de múltiples locales',
        'Reducción del tiempo de actualización de cartas',
        'Mejora en la presentación de productos',
      ],
      challenge:
        'Crear una plataforma que simplifique la digitalización de cartas para el sector hostelería, reduciendo costes operativos y mejorando la experiencia tanto del cliente como del establecimiento.',
      solution:
        'Desarrollamos una solución completa con frontend en Nuxt.js y backend en FastAPI, incluyendo sistema de gestión multi-establecimiento, personalización avanzada y herramientas de análisis para optimizar el rendimiento del negocio.',
      timeline: 'Desarrollo completado en 6 semanas',
      infoExtra: { label: 'Público objetivo', value: 'Bares y restaurantes de España' },
      resultsTitle: 'Impacto en el sector',
      resultsLead: 'Los resultados del proyecto demuestran el valor aportado al sector hostelería',
      techSection: {
        title: 'Arquitectura técnica',
        columns: [
          { title: 'Frontend (Nuxt.js)', items: ['Interfaz de usuario intuitiva', 'Componentes reutilizables', 'Optimización SEO integrada', 'Responsive design', 'PWA capabilities', 'Integración con APIs'] },
          { title: 'Backend (FastAPI)', items: ['API REST robusta', 'Autenticación segura', 'Base de datos PostgreSQL', 'Sistema de tokens', 'Análisis con Google Analytics', 'Escalabilidad horizontal'] },
        ],
      },
      showcase: {
        title: 'Funcionalidades clave',
        lead: 'Características que hacen de Tu Carta en Digital una solución única',
        items: [
          { title: 'Personalización', text: 'Los establecimientos pueden personalizar completamente el diseño de sus cartas, eligiendo colores, fuentes y estilos que reflejen su identidad de marca.' },
          { title: 'Multi-establecimiento', text: 'Gestión centralizada de múltiples locales desde una sola cuenta, permitiendo a cadenas de restaurantes administrar todas sus cartas eficientemente.' },
          { title: 'Actualizaciones en tiempo real', text: 'Cambios de precios y platos se reflejan instantáneamente en la carta digital, eliminando la necesidad de imprimir nuevas cartas físicas.' },
          { title: 'Analytics integrado', text: 'Google Analytics integrado para que los establecimientos puedan analizar el comportamiento de sus clientes y optimizar sus cartas.' },
        ],
      },
      seo: {
        title: 'Tu Carta en Digital - Plataforma Web | Pablo Alcalde',
        description: 'Desarrollo de Tu Carta en Digital, plataforma gratuita para digitalizar cartas de bares y restaurantes. Proyecto realizado con Nuxt.js, FastAPI y Google Analytics.',
        tags: ['tu carta en digital', 'digitalización cartas', 'hostelería digital', 'desarrollo web', 'Nuxt.js', 'FastAPI', 'plataforma web', 'bares restaurantes'],
      },
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'Tu Carta en Digital',
        description: 'Plataforma gratuita para digitalizar cartas de bares y restaurantes',
        url: 'https://tucartaendigital.es',
        applicationCategory: 'BusinessApplication',
        creator: { '@type': 'Person', name: 'Pablo Alcalde García', url: 'https://pabloalcalde.dev' },
        inLanguage: 'es',
      },
    },
    {
      slug: 'kiko-undefiled-burger',
      title: 'Kiko Undefiled Burger',
      category: 'Sitio Web Comercial',
      longDescription:
        'Sitio web corporativo para una nueva hamburguesería en el centro de Granada. Desarrollado con Vue.js y Nuxt.js, optimizado para SEO y rendimiento para maximizar la visibilidad online del negocio.',
      url: 'https://kikoundefiledburger.com',
      visitLabel: 'Ver sitio web',
      technologies: ['Vue.js', 'Nuxt.js', 'SSR', 'SEO', 'JavaScript', 'Tailwind CSS'],
      features: [
        'Renderizado del lado del servidor (SSR)',
        'Optimización SEO avanzada',
        'Experiencia de usuario fluida y rápida',
        'Estructura escalable para futuras funcionalidades',
        'Diseño responsive y moderno',
        'Carga rápida y rendimiento optimizado',
        'Integración con sistemas de reservas',
        'Optimización para dispositivos móviles',
      ],
      results: [
        'Mejor visibilidad en buscadores',
        'Experiencia de usuario excepcional',
        'Carga rápida y rendimiento optimizado',
        'Base sólida para crecimiento del negocio',
        'Aumento del tráfico orgánico',
        'Mejor conversión de visitantes a clientes',
      ],
      challenge:
        'Crear una presencia web sólida para una nueva hamburguesería que destaque en el competitivo mercado de Granada, con especial enfoque en SEO local y rendimiento.',
      solution:
        'Implementamos una solución con Nuxt.js que aprovecha el SSR para mejorar el SEO y la velocidad, creando una experiencia web excepcional que refleja la calidad del negocio y atrae clientes locales.',
      timeline: 'Desarrollo completado en 3 semanas',
      infoExtra: { label: 'Ubicación', value: 'Granada, Andalucía' },
      resultsTitle: 'Resultados obtenidos',
      resultsLead: 'Los resultados del proyecto demuestran el impacto positivo en el negocio',
      techSection: {
        title: 'Detalles técnicos',
        columns: [
          { title: 'Frontend', items: ['Vue.js 3 con Composition API', 'Nuxt.js para SSR y optimización SEO', 'Tailwind CSS para estilos', 'Componentes reutilizables', 'Optimización de imágenes'] },
          { title: 'SEO & Performance', items: ['Meta tags optimizados', 'Schema.org markup', 'Core Web Vitals optimizados', 'Sitemap XML generado', 'SEO local para Granada'] },
        ],
      },
      seo: {
        title: 'Kiko Undefiled Burger - Proyecto Web | Pablo Alcalde',
        description: 'Desarrollo del sitio web para Kiko Undefiled Burger en Granada. Proyecto realizado con Vue.js, Nuxt.js y optimización SEO avanzada para hamburguesería local.',
        tags: ['kiko undefiled burger', 'hamburguesería granada', 'desarrollo web', 'Vue.js', 'Nuxt.js', 'SEO local', 'sitio web comercial', 'restaurante granada'],
      },
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: 'Kiko Undefiled Burger - Sitio Web',
        description: 'Desarrollo del sitio web para hamburguesería Kiko Undefiled Burger en Granada',
        url: 'https://kikoundefiledburger.com',
        creator: { '@type': 'Person', name: 'Pablo Alcalde García', url: 'https://pabloalcalde.dev' },
        inLanguage: 'es',
      },
    },
  ],
  en: [
    {
      slug: 'tu-carta-en-digital',
      title: 'Tu Carta en Digital',
      category: 'Web Platform',
      longDescription:
        'Tu Carta en Digital is an innovative platform that lets bars and restaurants digitise their menus for free. Built with the latest technologies, it offers a complete solution to modernise the hospitality sector and make it more accessible.',
      url: 'https://tucartaendigital.es',
      visitLabel: 'Visit the platform',
      technologies: ['Nuxt.js', 'FastAPI', 'Google Analytics', 'APIs', 'Security tokens', 'Python', 'PostgreSQL'],
      features: [
        'Menu digitisation in seconds',
        'Full customisation of colours and style',
        'Management of multiple venues from one account',
        'Instant price and dish updates',
        'Google Analytics integration',
        'Token system for secure management',
        'Intuitive admin panel',
        'Support for multiple languages',
        'Menu export to PDF',
        'Automatic backup system',
      ],
      results: [
        'Cost savings for venues',
        'A modernised customer experience',
        'A more accessible, digital hospitality sector',
        'Centralised management of multiple venues',
        'Less time spent updating menus',
        'Better presentation of products',
      ],
      challenge:
        'Build a platform that simplifies menu digitisation for the hospitality sector, reducing operating costs and improving the experience for both customers and venues.',
      solution:
        'We built a complete solution with a Nuxt.js frontend and a FastAPI backend, including a multi-venue management system, advanced customisation and analytics tools to optimise business performance.',
      timeline: 'Built in 6 weeks',
      infoExtra: { label: 'Target audience', value: 'Bars and restaurants in Spain' },
      resultsTitle: 'Impact on the sector',
      resultsLead: 'The project results show the value delivered to the hospitality sector',
      techSection: {
        title: 'Technical architecture',
        columns: [
          { title: 'Frontend (Nuxt.js)', items: ['Intuitive user interface', 'Reusable components', 'Built-in SEO optimisation', 'Responsive design', 'PWA capabilities', 'API integration'] },
          { title: 'Backend (FastAPI)', items: ['Robust REST API', 'Secure authentication', 'PostgreSQL database', 'Token system', 'Google Analytics reporting', 'Horizontal scalability'] },
        ],
      },
      showcase: {
        title: 'Key features',
        lead: 'What makes Tu Carta en Digital a unique solution',
        items: [
          { title: 'Customisation', text: 'Venues can fully customise the design of their menus, choosing colours, fonts and styles that reflect their brand identity.' },
          { title: 'Multi-venue', text: 'Centralised management of multiple venues from a single account, so restaurant groups can manage all their menus efficiently.' },
          { title: 'Real-time updates', text: 'Price and dish changes show up instantly on the digital menu, removing the need to print new physical menus.' },
          { title: 'Built-in analytics', text: 'Google Analytics is integrated so venues can analyse their customers\' behaviour and optimise their menus.' },
        ],
      },
      seo: {
        title: 'Tu Carta en Digital - Web Platform | Pablo Alcalde',
        description: 'Development of Tu Carta en Digital, a free platform to digitise bar and restaurant menus. Built with Nuxt.js, FastAPI and Google Analytics.',
        tags: ['tu carta en digital', 'digital menu', 'hospitality software', 'web development', 'Nuxt.js', 'FastAPI', 'web platform', 'restaurants'],
      },
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'Tu Carta en Digital',
        description: 'Free platform to digitise bar and restaurant menus',
        url: 'https://tucartaendigital.es',
        applicationCategory: 'BusinessApplication',
        creator: { '@type': 'Person', name: 'Pablo Alcalde García', url: 'https://pabloalcalde.dev' },
        inLanguage: 'en',
      },
    },
    {
      slug: 'kiko-undefiled-burger',
      title: 'Kiko Undefiled Burger',
      category: 'Business Website',
      longDescription:
        'Corporate website for a new burger restaurant in the centre of Granada. Built with Vue.js and Nuxt.js, optimised for SEO and performance to maximise the business\'s online visibility.',
      url: 'https://kikoundefiledburger.com',
      visitLabel: 'Visit the website',
      technologies: ['Vue.js', 'Nuxt.js', 'SSR', 'SEO', 'JavaScript', 'Tailwind CSS'],
      features: [
        'Server-side rendering (SSR)',
        'Advanced SEO optimisation',
        'Smooth and fast user experience',
        'Scalable structure for future features',
        'Modern, responsive design',
        'Fast loading and optimised performance',
        'Integration with booking systems',
        'Optimised for mobile devices',
      ],
      results: [
        'Better visibility in search engines',
        'An outstanding user experience',
        'Fast loading and optimised performance',
        'A solid base for business growth',
        'Increased organic traffic',
        'Better conversion of visitors into customers',
      ],
      challenge:
        'Build a solid web presence for a new burger restaurant that stands out in Granada\'s competitive market, with a special focus on local SEO and performance.',
      solution:
        'We implemented a solution with Nuxt.js that uses SSR to improve SEO and speed, creating an outstanding web experience that reflects the quality of the business and attracts local customers.',
      timeline: 'Built in 3 weeks',
      infoExtra: { label: 'Location', value: 'Granada, Andalusia' },
      resultsTitle: 'Results achieved',
      resultsLead: 'The project results show the positive impact on the business',
      techSection: {
        title: 'Technical details',
        columns: [
          { title: 'Frontend', items: ['Vue.js 3 with the Composition API', 'Nuxt.js for SSR and SEO optimisation', 'Tailwind CSS for styling', 'Reusable components', 'Image optimisation'] },
          { title: 'SEO & Performance', items: ['Optimised meta tags', 'Schema.org markup', 'Optimised Core Web Vitals', 'Generated XML sitemap', 'Local SEO for Granada'] },
        ],
      },
      seo: {
        title: 'Kiko Undefiled Burger - Web Project | Pablo Alcalde',
        description: 'Development of the Kiko Undefiled Burger website in Granada. Built with Vue.js, Nuxt.js and advanced SEO optimisation for a local burger restaurant.',
        tags: ['kiko undefiled burger', 'burger restaurant granada', 'web development', 'Vue.js', 'Nuxt.js', 'local SEO', 'business website', 'restaurant website'],
      },
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: 'Kiko Undefiled Burger - Website',
        description: 'Website development for the burger restaurant Kiko Undefiled Burger in Granada',
        url: 'https://kikoundefiledburger.com',
        creator: { '@type': 'Person', name: 'Pablo Alcalde García', url: 'https://pabloalcalde.dev' },
        inLanguage: 'en',
      },
    },
  ],
};

export const projectLabels: Record<Lang, Record<string, string>> = {
  es: {
    allProjects: 'Ver todos los proyectos',
    detailsTitle: 'Detalles del proyecto',
    challenge: 'Desafío:',
    solution: 'Solución implementada:',
    info: 'Información del proyecto:',
    timeline: 'Timeline:',
    category: 'Categoría:',
    featuresTitle: 'Características implementadas:',
    techUsed: 'Tecnologías utilizadas:',
    indexTitle: 'Mis',
    indexHighlight: 'Proyectos',
    indexLead: 'Proyectos reales desarrollados para clientes, enfocados en rendimiento, SEO y experiencia de usuario excepcional. Cada proyecto representa una solución única a desafíos específicos del mercado.',
    indexChallenge: 'Desafío:',
    indexSolution: 'Solución:',
    indexResults: 'Resultados:',
    indexFeatures: 'Características principales:',
    indexTech: 'Tecnologías utilizadas:',
    indexVisit: 'Ver proyecto',
    indexDetails: 'Ver detalles técnicos',
    indexSeoTitle: 'Proyectos - Pablo Alcalde | AI Software Engineer & Full-Stack',
    indexSeoDescription: 'Proyectos reales: Tu Carta en Digital y Kiko Undefiled Burger. Desarrollo web con Vue.js, Nuxt.js, FastAPI, optimización SEO y rendimiento excepcional.',
  },
  en: {
    allProjects: 'View all projects',
    detailsTitle: 'Project details',
    challenge: 'Challenge:',
    solution: 'Solution implemented:',
    info: 'Project information:',
    timeline: 'Timeline:',
    category: 'Category:',
    featuresTitle: 'Features implemented:',
    techUsed: 'Technologies used:',
    indexTitle: 'My',
    indexHighlight: 'Projects',
    indexLead: 'Real projects built for clients, focused on performance, SEO and an outstanding user experience. Each project is a unique solution to a specific market challenge.',
    indexChallenge: 'Challenge:',
    indexSolution: 'Solution:',
    indexResults: 'Results:',
    indexFeatures: 'Key features:',
    indexTech: 'Technologies used:',
    indexVisit: 'View project',
    indexDetails: 'View technical details',
    indexSeoTitle: 'Projects - Pablo Alcalde | AI Software Engineer & Full-Stack',
    indexSeoDescription: 'Real projects: Tu Carta en Digital and Kiko Undefiled Burger. Web development with Vue.js, Nuxt.js, FastAPI, SEO optimisation and outstanding performance.',
  },
};
