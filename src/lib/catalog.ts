/**
 * Tipos y rutas del contenido público del sitio: proyectos, publicaciones y
 * paquetes de servicios. El sitio es solo en español y solo ofrece servicios.
 */

export type ProjectSummary = {
  id: number;
  year: number | null;
  clientName: string;
  services: string[];
  coverPublicId: string | null;
  slug: string;
  title: string;
  summary: string;
  descriptionMd?: string;
  images?: { cloudinaryPublicId: string; alt: string; position: number }[];
};

export type PostSummary = {
  id: number;
  coverPublicId: string | null;
  author: string;
  tags: string[];
  publishedAt: string | null;
  slug: string;
  title: string;
  excerpt: string;
  bodyMd?: string;
  linkedinEmbedUrl?: string | null;
};

/** Paquete de servicio: contenido, costo y tiempo de aplicación. */
export type ServicePlan = {
  id: number;
  serviceKey: string;
  priceCents: number;
  currency: string;
  billingPeriod: 'one_time' | 'monthly' | 'yearly';
  deliveryTime: string;
  badge: string;
  isFeatured: boolean;
  sortOrder: number;
  slug: string;
  name: string;
  tagline: string;
  includes: string[];
};

export const projectsPath = () => '/proyectos/';
export const blogPath = () => '/blog/';
