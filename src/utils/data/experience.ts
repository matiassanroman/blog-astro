export interface Experience {
  company: string;
  client?: string;
  // Aclaración sobre el puesto (por ejemplo, cambio de consultora a empleado)
  careerNote?: string;
  position: string;
  startDate: string;
  endDate: string;
  location: string;

  // Una línea: se muestra en el inicio y en la página de experiencia
  summary: string;
  // Lo que hice y conseguí: solo en la página de experiencia
  highlights: string[];

  technologies: string[];
}

export const experiences: Experience[] = [
  {
    company: "Banco Santander",
    careerNote:
      "Desde Sep. 2024 como empleado directo; de Abr. 2023 a Sep. 2024 como consultor externo de Talan, en el mismo proyecto. Área Corporate & Investment Banking (SCIB).",
    position: "Software Engineer",
    startDate: "Abr. 2023",
    endDate: "Actualidad",
    location: "Málaga, España",

    summary:
      "Pipeline ETL diario en Scala y Spark sobre Databricks que genera 10 reportes para equipos funcionales y reguladores.",

    highlights: [
      "Desarrollo y mantengo un pipeline ETL diario en Scala y Spark sobre Databricks (Azure) que ingesta y cruza 11 tablas para generar 10 reportes para equipos funcionales y reguladores.",
      "Automaticé en un proceso batch diario un análisis que se hacía a mano combinando Excel y consultas SQL, eliminando los errores y las pérdidas de información que se producían al cruzar los datos.",
      "Orquesto el proceso con 4 DAGs de Apache Airflow: 2 cargan los datos en el data lake (S3) y 2 los indexan en Elasticsearch para consultarlos en Kibana.",
      "Diseñé y mantengo 8 dashboards en Kibana que dan acceso a los 10 reportes del proceso.",
      "Delego tareas completas en agentes de IA (Devin, Claude Code), como la corrección de errores o el desarrollo de nuevas funcionalidades, y superviso y valido el resultado; uso GitHub Copilot en el día a día.",
    ],

    technologies: [
      "Scala",
      "Apache Spark",
      "Databricks",
      "Apache Airflow",
      "Elasticsearch",
      "Kibana",
      "AWS S3",
      "SQL",
    ],
  },

  {
    company: "VATES Software",
    client: "Claro",
    position: "Software Engineer",
    startDate: "Nov. 2022",
    endDate: "Abr. 2023",
    location: "Córdoba, Argentina",

    summary:
      "Backend para gestión de mora e integración de pagos, con Spring Boot, Kafka y PL/SQL.",

    highlights: [
      "Desarrollé con Spring Boot un MVP de integración con Mercado Pago: recibe las notificaciones de pago, registra las transacciones y actualiza su estado automáticamente.",
      "Integré microservicios con Apache Kafka para propagar eventos y el estado de las operaciones.",
      "Mantuve y optimicé procesos de gestión de mora en PL/SQL sobre Oracle.",
    ],

    technologies: [
      "Java",
      "Spring Boot",
      "Apache Kafka",
      "Microservicios",
      "PL/SQL",
      "Oracle",
    ],
  },

  {
    company: "CDA Informática",
    client: "Prisma Medios de Pago",
    position: "Software Engineer",
    startDate: "Ago. 2021",
    endDate: "Nov. 2022",
    location: "Buenos Aires, Argentina",

    summary:
      "Modernización de un sistema legacy de resúmenes de liquidación para comercios.",

    highlights: [
      "Modernicé un sistema legacy de resúmenes de liquidación para comercios, migrando funcionalidades de Java 7 y Scala a Java 8 y Spring Boot.",
      "Migré a APIs REST los módulos de generación y visualización de resúmenes, lo que desacopló el sistema y facilitó futuras integraciones.",
      "Desarrollé un prototipo en React para buscar y visualizar resúmenes de liquidación.",
    ],

    technologies: ["Java", "Spring Boot", "Scala", "APIs REST", "React"],
  },

  {
    company: "UNICEN",
    position: "Profesor Universitario Asistente",
    startDate: "Mar. 2021",
    endDate: "Ago. 2021",
    location: "Tandil, Argentina",

    summary:
      "Docente de Programación 3: POO en Java, recursión, árboles y grafos.",

    highlights: [],

    technologies: [
      "Java",
      "Programación Orientada a Objetos",
      "Algoritmos",
      "Estructuras de Datos",
    ],
  },

  {
    company: "Iraunkorrenek",
    position: "Full Stack Developer",
    startDate: "Dic. 2019",
    endDate: "Ago. 2021",
    location: "Tandil, Argentina",

    summary:
      "Desarrollo de RxTro, una plataforma de gestión de citas médicas.",

    highlights: [
      "Lideré la migración de RxTro, una plataforma de gestión de citas médicas, de Liferay 6 a Liferay 7.",
      "Desarrollé nuevas funcionalidades y mantuve componentes con Java, JSP y JavaScript.",
    ],

    technologies: ["Java", "Liferay", "JSP", "JavaScript"],
  },
];
