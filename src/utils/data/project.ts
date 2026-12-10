// Portada de la card: capturas reales dentro de un marco de navegador o de
// teléfono. Las imágenes van en public/projects/.
export interface ProjectCover {
  frame: "browser" | "phone";
  images: { src: string; alt: string }[];
  // Pasos que se muestran sobre la captura (para procesos automáticos)
  flow?: string[];
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  href: string;
  articleHref: string;
  cover: ProjectCover;
}

export const projects: Project[] = [
  {
    title: "Habit Check",
    description:
      "Aplicación para crear y gestionar hábitos diarios, registrar tus avances y visualizar tu progreso de forma sencilla.",
    tags: ["React Native", "Expo", "JavaScript"],
    href: "https://github.com/matiassanroman/habitus",
    articleHref: "habit-check",
    cover: {
      frame: "phone",
      images: [
        { src: "/projects/habit-check-6.webp", alt: "Lista de hábitos creados con los días de la semana y la racha" },
        { src: "/projects/habit-check-1.webp", alt: "Pantalla de hoy con el calendario semanal y los hábitos del día" },
      ],
    },
  },

  {
    title: "SMEvolutionSport",
    description:
      "Aplicación web para la gestión de socios, pagos y actividades de un gimnasio.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "PWA"],
    href: "https://smevolutionsport.ar",
    articleHref: "smevolution-sport",
    cover: {
      frame: "browser",
      images: [{ src: "/projects/smevolution-sport.webp", alt: "Inicio de SMEvolutionSport con accesos a profesores, noticias, rutinas y artículos" }],
    },
  },

  {
    title: "Smart Expenses",
    description:
      "Automatización para procesar y clasificar movimientos bancarios a partir de correos electrónicos y registrarlos en Google Sheets.",
    tags: ["Python", "GitHub Actions", "Gmail", "Google Sheets"],
    href: "https://github.com/matiassanroman/smart_expenses",
    articleHref: "smart-expenses",
    cover: {
      frame: "browser",
      images: [{ src: "/projects/smart-expenses.webp", alt: "Planilla de Google Sheets con gastos clasificados por fecha, categoría e importe" }],
      flow: ["Gmail", "GitHub Actions", "Google Sheets"],
    },
  },

  {
    title: "Portfolio Website",
    description:
      "Portfolio personal con mi experiencia profesional, proyectos personales y artículos sobre desarrollo de software y tecnologías que exploro y utilizo.",
    tags: ["Astro", "Tailwind CSS", "TypeScript"],
    href: "https://github.com/matiassanroman/blog-astro",
    articleHref: "portfolio-website",
    cover: {
      frame: "browser",
      images: [{ src: "/projects/portfolio-website.webp", alt: "Inicio de este sitio" }],
    },
  },
];
