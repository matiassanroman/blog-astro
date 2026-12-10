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
  // Qué se logró: se muestra debajo de la descripción con un check
  result?: string;
  tags: string[];
  href: string;
  articleHref: string;
  cover: ProjectCover;
}

export const projects: Project[] = [
  {
    title: "Habit Check",
    description:
      "App móvil para crear hábitos, marcarlos cada día y ver la racha y el progreso por semana.",
    result: "En proceso de publicación en Google Play.",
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
      "Sistema web para un gimnasio: socios, cuotas, pagos, rutinas y noticias, instalable en el celular como app (PWA).",
    result:
      "Estuvo en uso en un gimnasio real; hoy lo reemplaza una nueva versión que estoy desarrollando.",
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
      "Lee los avisos de movimientos que el banco envía por correo, clasifica cada gasto por categoría y lo carga en Google Sheets, sin intervención manual.",
    result:
      "Se ejecuta automáticamente una vez al día y registra los movimientos del día anterior.",
    tags: ["Python", "GitHub Actions", "Gmail", "Google Sheets"],
    href: "https://github.com/matiassanroman/smart_expenses",
    articleHref: "smart-expenses",
    cover: {
      frame: "browser",
      images: [{ src: "/projects/smart-expenses.webp", alt: "Planilla de Google Sheets con gastos clasificados por fecha, categoría e importe" }],
      flow: ["Gmail", "Python", "Google Sheets"],
    },
  },

  {
    title: "Portfolio Website",
    description:
      "Portfolio personal con mi experiencia profesional, proyectos personales y artículos sobre desarrollo de software y tecnologías que exploro y utilizo.",
    tags: ["Astro", "Tailwind CSS", "TypeScript"],
    href: "https://github.com/matiassanroman/blog-astro",
    result:
      "Sitio estático, sin cookies, con RSS y optimizado para que cargue rápido en el celular.",
    articleHref: "portfolio-website",
    cover: {
      frame: "browser",
      images: [{ src: "/projects/portfolio-website.webp", alt: "Inicio de este sitio" }],
    },
  },
];
