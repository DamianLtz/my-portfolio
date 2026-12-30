export type Technologies = {
  frontend: string[];
  backend: string[];
  tooling: string[];
};

export type ProjectRole =
  | "Relevamiento"
  | "Arquitectura"
  | "Diseño UI/UX"
  | "Frontend"
  | "Backend"
  | "Base de datos"
  | "Deploy"
  | "Testing";

export type ArchitectureLayer = {
  /** Nombre de la capa, ej: "Cliente", "API", "Datos" */
  name: string;
  /** Piezas de la capa, ej: ["SPA React + Vite", "Lector QR"] */
  items: string[];
};

export type ProjectDecision = {
  /** La decisión en una línea, ej: "SPA con Vite en lugar de Next.js" */
  title: string;
  /** Por qué: alternativas evaluadas y tradeoffs */
  description: string;
};

export type CaseStudy = {
  context: string;
  role: ProjectRole[];
  architecture?: {
    summary: string;
    layers: ArchitectureLayer[];
  };
  decisions?: ProjectDecision[];
  challenge?: string;
  results?: string[];
  ai?: string;
};

export type Project = {
  id: string;
  date: string;
  title: string;
  description: string;
  technologies: string[];
  href?: string;
  images?: string[];
  imageAspect?: "video" | "portrait" | "square";
  /** Aclaración que se muestra arriba de la galería */
  imagesNote?: string;
  inProgress?: boolean;
  caseStudy?: CaseStudy;
};
