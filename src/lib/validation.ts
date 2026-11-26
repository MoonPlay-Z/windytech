import { z } from 'zod';

/**
 * Convierte los errores de Zod en mensajes legibles en español, agrupados
 * por campo, para mostrarlos en el panel sin jerga técnica.
 */
export function fieldErrors(error: z.ZodError): Record<string, string[]> {
  const fields: Record<string, string[]> = {};

  for (const issue of error.issues) {
    const key = issue.path.length > 0 ? issue.path.join('.') : 'formulario';
    const list = (fields[key] ??= []);
    const message = translateIssue(issue);
    if (!list.includes(message)) list.push(message);
  }

  return fields;
}

/** Mensaje propio del esquema (en español) si lo hay. */
function custom(issue: z.core.$ZodIssue): string | null {
  const message = issue.message ?? '';
  return message && !/^Too |^Invalid |^Expected |^Unrecognized/i.test(message)
    ? message
    : null;
}

function translateIssue(issue: z.core.$ZodIssue): string {
  switch (issue.code) {
    case 'invalid_type':
      if (issue.input === undefined || issue.input === null) {
        return 'Este campo es obligatorio.';
      }
      return 'Tipo de valor no válido.';
    case 'invalid_format':
      if (issue.format === 'email') return 'Escribe un correo válido.';
      return issue.message;
    case 'invalid_value':
      return 'Valor no válido.';
    case 'invalid_union':
      return 'Valor no válido.';
    case 'too_small':
      if (issue.minimum === 1) return 'Este campo es obligatorio.';
      return custom(issue) ?? `El valor mínimo es ${issue.minimum}.`;
    case 'too_big':
      return custom(issue) ?? `El valor máximo es ${issue.maximum}.`;
    default:
      return issue.message || 'Valor no válido.';
  }
}

const slug = z
  .string()
  .trim()
  .min(2)
  .max(120)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug inválido: usa minúsculas, números y guiones.');

export const projectSchema = z.object({
  id: z.coerce.number().int().positive().optional(),
  year: z.coerce.number().int().min(2000).max(2100).nullable().optional(),
  clientName: z.string().trim().max(160).default(''),
  clientApproved: z.coerce.boolean().default(false),
  services: z.array(z.string().trim().max(120)).default([]),
  coverPublicId: z.string().trim().max(300).nullable().optional(),
  isPublished: z.coerce.boolean().default(false),
  sortOrder: z.coerce.number().int().min(0).default(0),
  translations: z.array(
    z.object({
      locale: z.literal('es').default('es'),
      slug,
      title: z.string().trim().min(2).max(180),
      summary: z.string().trim().max(600).default(''),
      descriptionMd: z.string().trim().max(20_000).default(''),
    }),
  ).min(1),
  images: z
    .array(
      z.object({
        cloudinaryPublicId: z.string().trim().min(1).max(300),
        alt: z.string().trim().min(2).max(200),
        position: z.coerce.number().int().min(0).default(0),
      }),
    )
    .default([]),
});

export const postSchema = z.object({
  id: z.coerce.number().int().positive().optional(),
  coverPublicId: z.string().trim().max(300).nullable().optional(),
  author: z.string().trim().max(120).default('Windytech'),
  tags: z.array(z.string().trim().max(60)).default([]),
  publishedAt: z.string().trim().optional(),
  isPublished: z.coerce.boolean().default(false),
  linkedinEmbedUrl: z.string().trim().max(2000).nullable().optional(),
  translations: z.array(
    z.object({
      locale: z.literal('es').default('es'),
      slug,
      title: z.string().trim().min(2).max(180),
      excerpt: z.string().trim().max(600).default(''),
      bodyMd: z.string().trim().max(50_000).default(''),
    }),
  ).min(1),
});

export const servicePlanSchema = z.object({
  id: z.coerce.number().int().positive().optional(),
  serviceKey: z.string().trim().max(60).default(''),
  price: z.coerce.number().min(0).max(1_000_000),
  currency: z.enum(['USD', 'VES']).default('USD'),
  billingPeriod: z.enum(['one_time', 'monthly', 'yearly']).default('one_time'),
  deliveryTime: z.string().trim().max(120).default(''),
  badge: z.string().trim().max(80).default(''),
  isActive: z.coerce.boolean().default(true),
  isFeatured: z.coerce.boolean().default(false),
  sortOrder: z.coerce.number().int().min(0).default(0),
  translations: z
    .array(
      z.object({
        locale: z.literal('es').default('es'),
        slug,
        name: z.string().trim().min(2).max(120),
        tagline: z.string().trim().max(300).default(''),
        includes: z.array(z.string().trim().min(2).max(300)).max(30).default([]),
      }),
    )
    .min(1),
});

export const loginSchema = z.object({
  email: z.string().trim().check(z.email()).max(200),
  password: z.string().min(8).max(200),
});

/** Convierte dólares del formulario a centavos enteros. */
export function dollarsToCents(value: number): number {
  return Math.round(value * 100);
}

/** Solicitud de servicio desde el formulario de contacto. */
export const leadSchema = z.object({
  name: z.string().trim().min(2).max(120),
  business: z.string().trim().max(120).default(''),
  phone: z.string().trim().max(40).default(''),
  email: z.union([z.string().trim().check(z.email()).max(200), z.literal('')]).default(''),
  service: z.string().trim().max(120).default(''),
  message: z.string().trim().max(1500).default(''),
  channel: z.string().trim().max(40).default('web'),
  source: z.string().trim().max(60).default(''),
  campaign: z.string().trim().max(120).default(''),
  website: z.string().max(0).optional(), // honeypot
});
