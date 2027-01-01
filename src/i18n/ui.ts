import type { Locale } from "./config";

export interface UIStrings {
  meta: {
    title: string;
    description: string;
    ogLocale: string;
    jobTitle: string;
    schemaDescription: string;
    knowsAbout: string[];
  };
  nav: {
    home: string;
    experience: string;
    projects: string;
    technologies: string;
    contact: string;
    mainAria: string;
    mobileAria: string;
    mobileMenuDialogAria: string;
    mobileSections: string;
    mobileConnect: string;
    openMenu: string;
    closeMenu: string;
  };
  theme: {
    switchToDark: string;
    switchToLight: string;
  };
  language: {
    ariaLabel: string;
    esLabel: string;
    enLabel: string;
  };
  intro: {
    greeting: string;
    location: string;
    bio: string;
    avatarAlt: string;
  };
  sections: {
    experience: string;
    projects: string;
    technologies: string;
    contact: string;
  };
  projectDetail: {
    backToProjects: string;
    viewSite: string;
    viewCode: string;
    galleryTitle: string;
    detailsAria: string;
    logoAltPrefix: string;
    placeholderLabel: string;
  };
  lightbox: {
    dialogAria: string;
    resetView: string;
    close: string;
    prevImage: string;
    nextImage: string;
    imageOf: (current: number, total: number) => string;
  };
  contact: {
    headline: string;
    copyEmail: string;
    copied: string;
    copyAriaPrefix: string;
    copiedAria: string;
    socialNavAria: string;
    downloadCv: string;
    mailLabel: string;
    cvLabel: string;
  };
  notFound: {
    title: string;
    description: string;
    backToProjects: string;
  };
  backToTop: {
    label: string;
  };
  footer: {
    tagline: string;
    sectionsTitle: string;
    connectTitle: string;
    rights: string;
    wordmarkHint: string;
  };
}

export const ui: Record<Locale, UIStrings> = {
  es: {
    meta: {
      title: "Johan Carrasco | Ingeniero de Software",
      description:
        "Portafolio de Johan Carrasco, ingeniero de software especializado en aplicaciones web escalables y confiables.",
      ogLocale: "es_CL",
      jobTitle: "Ingeniero de Software",
      schemaDescription:
        "Ingeniero de software especializado en aplicaciones web escalables y confiables.",
      knowsAbout: [
        "Desarrollo web",
        "React",
        "Next.js",
        "NestJS",
        "TypeScript",
        "Python",
      ],
    },
    nav: {
      home: "Inicio",
      experience: "Experiencia",
      projects: "Proyectos",
      technologies: "Tecnologías",
      contact: "Contacto",
      mainAria: "Navegación principal",
      mobileAria: "Navegación móvil",
      mobileMenuDialogAria: "Menú",
      mobileSections: "Secciones",
      mobileConnect: "Conectar",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
    },
    theme: {
      switchToDark: "Cambiar a tema oscuro",
      switchToLight: "Cambiar a tema claro",
    },
    language: {
      ariaLabel: "Cambiar idioma",
      esLabel: "Español",
      enLabel: "English",
    },
    intro: {
      greeting: "Hola, soy",
      location: "Rancagua, Chile",
      bio: "Ingeniero de Software enfocado en desarrollar aplicaciones web escalables y confiables de extremo a extremo. Con experiencia llevando proyectos a producción, priorizando la calidad, la mantenibilidad y una sólida experiencia de usuario.",
      avatarAlt: "Johan Carrasco",
    },
    sections: {
      experience: "Experiencia",
      projects: "Proyectos",
      technologies: "Tecnologías",
      contact: "Contacto",
    },
    projectDetail: {
      backToProjects: "Volver a proyectos",
      viewSite: "Ver sitio",
      viewCode: "Ver código",
      galleryTitle: "Galería y Multimedia",
      detailsAria: "Detalles del proyecto",
      logoAltPrefix: "Logo de",
      placeholderLabel: "IMAGEN DEL PROYECTO",
    },
    lightbox: {
      dialogAria: "Visor de imágenes",
      resetView: "Restablecer vista",
      close: "Cerrar",
      prevImage: "Imagen anterior",
      nextImage: "Imagen siguiente",
      imageOf: (current, total) => `Imagen ${current} de ${total}`,
    },
    contact: {
      headline:
        "¿Tienes un puesto, un proyecto o una idea en mente? Conversemos.",
      copyEmail: "Copiar correo",
      copied: "Correo copiado",
      copyAriaPrefix: "Copiar correo",
      copiedAria: "Correo copiado al portapapeles",
      socialNavAria: "Enlaces de contacto",
      downloadCv: "Descargar CV",
      mailLabel: "Correo",
      cvLabel: "CV",
    },
    notFound: {
      title: "Proyecto no encontrado",
      description: "El proyecto que buscas no existe o cambió de dirección.",
      backToProjects: "Volver a proyectos",
    },
    backToTop: {
      label: "Volver arriba",
    },
    footer: {
      tagline: "Ingeniero de Software · Rancagua, Chile",
      sectionsTitle: "Secciones",
      connectTitle: "Conectar",
      rights: "Johan Carrasco",
      wordmarkHint: "Johan Carrasco",
    },
  },
  en: {
    meta: {
      title: "Johan Carrasco | Software Engineer",
      description:
        "Portfolio of Johan Carrasco, a software engineer specializing in scalable, reliable web applications.",
      ogLocale: "en_US",
      jobTitle: "Software Engineer",
      schemaDescription:
        "Software engineer specializing in scalable, reliable web applications.",
      knowsAbout: [
        "Web Development",
        "React",
        "Next.js",
        "NestJS",
        "TypeScript",
        "Python",
      ],
    },
    nav: {
      home: "Home",
      experience: "Experience",
      projects: "Projects",
      technologies: "Technologies",
      contact: "Contact",
      mainAria: "Main navigation",
      mobileAria: "Mobile navigation",
      mobileMenuDialogAria: "Menu",
      mobileSections: "Sections",
      mobileConnect: "Connect",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    theme: {
      switchToDark: "Switch to dark theme",
      switchToLight: "Switch to light theme",
    },
    language: {
      ariaLabel: "Change language",
      esLabel: "Español",
      enLabel: "English",
    },
    intro: {
      greeting: "Hi, I'm",
      location: "Rancagua, Chile",
      bio: "Software Engineer focused on building scalable, reliable end-to-end web applications. Experienced in shipping projects to production, with a strong emphasis on quality, maintainability, and user experience.",
      avatarAlt: "Johan Carrasco",
    },
    sections: {
      experience: "Experience",
      projects: "Projects",
      technologies: "Technologies",
      contact: "Contact",
    },
    projectDetail: {
      backToProjects: "Back to projects",
      viewSite: "Live site",
      viewCode: "View code",
      galleryTitle: "Gallery & Media",
      detailsAria: "Project details",
      logoAltPrefix: "Logo of",
      placeholderLabel: "PROJECT IMAGE",
    },
    lightbox: {
      dialogAria: "Image viewer",
      resetView: "Reset view",
      close: "Close",
      prevImage: "Previous image",
      nextImage: "Next image",
      imageOf: (current, total) => `Image ${current} of ${total}`,
    },
    contact: {
      headline: "Have a role, project, or idea in mind? Let's talk.",
      copyEmail: "Copy email",
      copied: "Email copied",
      copyAriaPrefix: "Copy email",
      copiedAria: "Email copied to clipboard",
      socialNavAria: "Contact links",
      downloadCv: "Download CV",
      mailLabel: "Email",
      cvLabel: "CV",
    },
    notFound: {
      title: "Project not found",
      description: "The project you're looking for doesn't exist or has moved.",
      backToProjects: "Back to projects",
    },
    backToTop: {
      label: "Back to top",
    },
    footer: {
      tagline: "Software Engineer · Rancagua, Chile",
      sectionsTitle: "Sections",
      connectTitle: "Connect",
      rights: "Johan Carrasco",
      wordmarkHint: "Johan Carrasco",
    },
  },
};

export function getUI(locale: Locale): UIStrings {
  return ui[locale];
}
