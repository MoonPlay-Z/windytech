import { sql, type SQL } from 'drizzle-orm';
import { getDb } from './index';
import type {
  PostSummary,
  ProjectSummary,
  ServicePlan,
} from '../catalog';
import type { LiveStats } from '../live';
import { parseLiveStats } from '../live';
import { ttlCache } from '../cache';

type Row = Record<string, unknown>;

function db() {
  return getDb();
}

async function safeRows<T = Row>(query: SQL): Promise<T[]> {
  const client = db();
  if (!client) return [];
  try {
    const result = await client.execute(query);
    return result.rows as T[];
  } catch (error) {
    console.error('[db] consulta fallida:', (error as Error).message);
    return [];
  }
}

async function one<T = Row>(query: SQL): Promise<T | null> {
  const list = await safeRows<T>(query);
  return list[0] ?? null;
}

/**
 * Serializa un arreglo de strings como literal de PostgreSQL (`{a,b}`).
 * Necesario porque Drizzle interpreta un array embebido en `sql` como una
 * lista de placeholders y no como el valor de una columna `text[]`.
 */
function textArrayLiteral(values: string[]): string {
  const escaped = values.map(
    (value) => `"${String(value).replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`,
  );
  return `{${escaped.join(',')}}`;
}

/* ------------------------------------------------------------------ */
/* Proyectos y blog                                                    */
/* ------------------------------------------------------------------ */

export async function getProjects(): Promise<ProjectSummary[]> {
  const rows = await safeRows(
    sql`SELECT p.id, p.year, p.client_name AS "clientName", p.services,
               p.cover_public_id AS "coverPublicId",
               t.slug, t.title, t.summary
        FROM projects p
        JOIN project_translations t ON t.project_id = p.id AND t.locale = 'es'
        WHERE p.is_published = true AND p.client_approved = true
        ORDER BY p.sort_order ASC, p.year DESC NULLS LAST, p.id DESC`,
  );
  return rows as unknown as ProjectSummary[];
}

export async function getProject(slug: string): Promise<ProjectSummary | null> {
  const row = await one(
    sql`SELECT p.id, p.year, p.client_name AS "clientName", p.services,
               p.cover_public_id AS "coverPublicId",
               t.slug, t.title, t.summary, t.description_md AS "descriptionMd"
        FROM projects p
        JOIN project_translations t ON t.project_id = p.id AND t.locale = 'es'
        WHERE p.is_published = true AND p.client_approved = true AND t.slug = ${slug}
        LIMIT 1`,
  );
  if (!row) return null;
  const id = Number(row.id);
  const images = await safeRows(
    sql`SELECT cloudinary_public_id AS "cloudinaryPublicId", alt, position
        FROM project_images WHERE project_id = ${id} ORDER BY position ASC, id ASC`,
  );
  return { ...(row as unknown as ProjectSummary), id, images } as ProjectSummary;
}

export async function getPosts(): Promise<PostSummary[]> {
  const rows = await safeRows(
    sql`SELECT p.id, p.cover_public_id AS "coverPublicId", p.author, p.tags,
               p.published_at AS "publishedAt", p.linkedin_embed_url AS "linkedinEmbedUrl",
               t.slug, t.title, t.excerpt
        FROM posts p
        JOIN post_translations t ON t.post_id = p.id AND t.locale = 'es'
        WHERE p.is_published = true AND (p.published_at IS NULL OR p.published_at <= now())
        ORDER BY p.published_at DESC NULLS LAST, p.id DESC`,
  );
  return rows as unknown as PostSummary[];
}

export async function getPost(slug: string): Promise<PostSummary | null> {
  const row = await one(
    sql`SELECT p.id, p.cover_public_id AS "coverPublicId", p.author, p.tags,
               p.published_at AS "publishedAt", p.linkedin_embed_url AS "linkedinEmbedUrl",
               t.slug, t.title, t.excerpt, t.body_md AS "bodyMd"
        FROM posts p
        JOIN post_translations t ON t.post_id = p.id AND t.locale = 'es'
        WHERE p.is_published = true AND (p.published_at IS NULL OR p.published_at <= now())
          AND t.slug = ${slug}
        LIMIT 1`,
  );
  return (row as unknown as PostSummary) ?? null;
}

/* ------------------------------------------------------------------ */
/* Administración                                                      */
/* ------------------------------------------------------------------ */

export async function findAdminByEmail(email: string) {
  return one<{ id: number; email: string; passwordHash: string; role: 'OWNER' | 'EDITOR'; isActive: boolean }>(
    sql`SELECT id, email, password_hash AS "passwordHash", role, is_active AS "isActive"
        FROM admin_users WHERE lower(email) = lower(${email}) LIMIT 1`,
  );
}

export async function findAdminById(id: number) {
  return one<{ id: number; email: string; role: 'OWNER' | 'EDITOR'; isActive: boolean }>(
    sql`SELECT id, email, role, is_active AS "isActive" FROM admin_users WHERE id = ${id} LIMIT 1`,
  );
}

export async function createAdmin(email: string, passwordHash: string, role: 'OWNER' | 'EDITOR', createdBy: number | null) {
  const client = db();
  if (!client) return null;
  const result = await client.execute(
    sql`INSERT INTO admin_users (email, password_hash, role, created_by)
        VALUES (${email.toLowerCase()}, ${passwordHash}, ${role}, ${createdBy})
        RETURNING id`,
  );
  return Number((result.rows[0] as { id: number }).id);
}

export async function listAdmins() {
  return safeRows<{ id: number; email: string; role: string; isActive: boolean; createdAt: string }>(
    sql`SELECT id, email, role, is_active AS "isActive", created_at AS "createdAt"
        FROM admin_users ORDER BY id ASC`,
  );
}

export async function updateAdmin(id: number, fields: { role?: string; isActive?: boolean }) {
  const client = db();
  if (!client) return false;
  if (fields.role) {
    await client.execute(sql`UPDATE admin_users SET role = ${fields.role} WHERE id = ${id}`);
  }
  if (typeof fields.isActive === 'boolean') {
    await client.execute(sql`UPDATE admin_users SET is_active = ${fields.isActive} WHERE id = ${id}`);
  }
  return true;
}

export async function updateAdminPassword(id: number, passwordHash: string) {
  const client = db();
  if (!client) return false;
  await client.execute(sql`UPDATE admin_users SET password_hash = ${passwordHash} WHERE id = ${id}`);
  return true;
}

export async function updateAdminEmail(id: number, email: string) {
  const client = db();
  if (!client) return false;
  await client.execute(sql`UPDATE admin_users SET email = ${email.toLowerCase()} WHERE id = ${id}`);
  return true;
}

export async function findAdminByEmailExcludingSelf(id: number, email: string) {
  return one<{ id: number }>(
    sql`SELECT id FROM admin_users WHERE lower(email) = lower(${email}) AND id <> ${id} LIMIT 1`
  );
}

/* Sesiones */

export async function insertSession(tokenHash: string, adminId: number, expiresAt: Date, ipHash: string, userAgent: string) {
  const client = db();
  if (!client) return false;
  await client.execute(
    sql`INSERT INTO sessions (token_hash, admin_id, expires_at, ip_hash, user_agent)
        VALUES (${tokenHash}, ${adminId}, ${expiresAt}, ${ipHash}, ${userAgent.slice(0, 400)})`,
  );
  return true;
}

export async function findSession(tokenHash: string) {
  return one<{ id: number; adminId: number; expiresAt: Date; role: string; email: string; isActive: boolean }>(
    sql`SELECT s.id, s.admin_id AS "adminId", s.expires_at AS "expiresAt",
               a.role, a.email, a.is_active AS "isActive"
        FROM sessions s JOIN admin_users a ON a.id = s.admin_id
        WHERE s.token_hash = ${tokenHash} AND s.expires_at > now() LIMIT 1`,
  );
}

export async function deleteSession(tokenHash: string) {
  const client = db();
  if (!client) return false;
  await client.execute(sql`DELETE FROM sessions WHERE token_hash = ${tokenHash}`);
  return true;
}

/** Cierra todas las sesiones de un administrador (cambio de clave o baja). */
export async function deleteSessionsByAdmin(adminId: number) {
  const client = db();
  if (!client) return false;
  await client.execute(sql`DELETE FROM sessions WHERE admin_id = ${adminId}`);
  return true;
}

export async function purgeExpiredSessions() {
  const client = db();
  if (!client) return false;
  await client.execute(sql`DELETE FROM sessions WHERE expires_at < now()`);
  return true;
}

export async function writeAudit(actorId: number | null, action: string, entity: string, entityId: string, diff: unknown) {
  const client = db();
  if (!client) return;
  try {
    await client.execute(
      sql`INSERT INTO audit_log (actor_id, action, entity, entity_id, diff)
          VALUES (${actorId}, ${action}, ${entity}, ${entityId}, ${JSON.stringify(diff)}::jsonb)`,
    );
  } catch {
    /* la auditoría no debe romper la operación principal */
  }
}

/* Proyectos (admin) */

export async function listProjectsAdmin() {
  return safeRows<{
    id: number;
    year: number | null;
    clientName: string;
    clientApproved: boolean;
    isPublished: boolean;
    coverPublicId: string | null;
    sortOrder: number;
    title: string;
    slug: string;
  }>(
    sql`SELECT p.id, p.year, p.client_name AS "clientName", p.client_approved AS "clientApproved",
               p.is_published AS "isPublished", p.cover_public_id AS "coverPublicId", p.sort_order AS "sortOrder",
               COALESCE(t.title, '') AS title, COALESCE(t.slug, '') AS slug
        FROM projects p
        LEFT JOIN project_translations t ON t.project_id = p.id AND t.locale = 'es'
        ORDER BY p.sort_order ASC, p.id DESC`,
  );
}

export type ProjectAdmin = {
  id: number;
  year: number | null;
  clientName: string;
  clientApproved: boolean;
  isPublished: boolean;
  coverPublicId: string | null;
  sortOrder: number;
  services: string[];
  translations: { locale: string; slug: string; title: string; summary: string; descriptionMd: string }[];
  images: { cloudinaryPublicId: string; alt: string; position: number }[];
};

export async function getProjectAdmin(id: number): Promise<ProjectAdmin | null> {
  const project = await one<Row>(
    sql`SELECT id, year, client_name AS "clientName", client_approved AS "clientApproved",
               services, cover_public_id AS "coverPublicId", is_published AS "isPublished", sort_order AS "sortOrder"
        FROM projects WHERE id = ${id} LIMIT 1`,
  );
  if (!project) return null;
  const [translations, images] = await Promise.all([
    safeRows(sql`SELECT locale, slug, title, summary, description_md AS "descriptionMd"
                 FROM project_translations WHERE project_id = ${id}`),
    safeRows(sql`SELECT cloudinary_public_id AS "cloudinaryPublicId", alt, position
                 FROM project_images WHERE project_id = ${id} ORDER BY position ASC`),
  ]);
  return { ...project, translations, images } as unknown as ProjectAdmin;
}

export async function saveProject(input: {
  id?: number;
  year: number | null;
  clientName: string;
  clientApproved: boolean;
  services: string[];
  coverPublicId: string | null;
  isPublished: boolean;
  sortOrder: number;
  translations: { locale: string; slug: string; title: string; summary: string; descriptionMd: string }[];
  images: { cloudinaryPublicId: string; alt: string; position: number }[];
}): Promise<number | null> {
  const client = db();
  if (!client) return null;
  return client.transaction(async (tx) => {
    let id = input.id ?? 0;
    if (id) {
      await tx.execute(
        sql`UPDATE projects SET year = ${input.year}, client_name = ${input.clientName},
                client_approved = ${input.clientApproved}, services = ${textArrayLiteral(input.services)}::text[],
                cover_public_id = ${input.coverPublicId}, is_published = ${input.isPublished},
                sort_order = ${input.sortOrder}, updated_at = now() WHERE id = ${id}`,
      );
    } else {
      const result = await tx.execute(
        sql`INSERT INTO projects (year, client_name, client_approved, services, cover_public_id, is_published, sort_order)
            VALUES (${input.year}, ${input.clientName}, ${input.clientApproved}, ${textArrayLiteral(input.services)}::text[],
                ${input.coverPublicId}, ${input.isPublished}, ${input.sortOrder}) RETURNING id`,
      );
      id = Number((result.rows[0] as { id: number }).id);
    }
    for (const tr of input.translations) {
      await tx.execute(
        sql`DELETE FROM project_translations WHERE project_id = ${id} AND locale = ${tr.locale}`,
      );
      await tx.execute(
        sql`INSERT INTO project_translations (project_id, locale, slug, title, summary, description_md)
            VALUES (${id}, ${tr.locale}, ${tr.slug}, ${tr.title}, ${tr.summary}, ${tr.descriptionMd})`,
      );
    }
    if (input.images.length > 0) {
      await tx.execute(sql`DELETE FROM project_images WHERE project_id = ${id}`);
      for (const image of input.images) {
        await tx.execute(
          sql`INSERT INTO project_images (project_id, cloudinary_public_id, alt, position)
              VALUES (${id}, ${image.cloudinaryPublicId}, ${image.alt}, ${image.position})`,
        );
      }
    }
    return id;
  });
}

export async function deleteProject(id: number) {
  const client = db();
  if (!client) return false;
  await client.execute(sql`DELETE FROM projects WHERE id = ${id}`);
  return true;
}

export async function projectSlugInUse(
  _locale: string,
  slug: string,
  excludeProjectId: number | null = null,
): Promise<boolean> {
  const row = await one<{ exists: boolean }>(
    sql`SELECT EXISTS (
            SELECT 1 FROM project_translations
            WHERE locale = 'es' AND slug = ${slug}
              AND (${excludeProjectId}::int IS NULL OR project_id <> ${excludeProjectId})
        ) AS exists`,
  );
  return Boolean(row?.exists);
}

/* Publicaciones (admin) */

export async function listPostsAdmin() {
  return safeRows<{
    id: number;
    author: string;
    isPublished: boolean;
    publishedAt: string | null;
    coverPublicId: string | null;
    title: string;
    slug: string;
  }>(
    sql`SELECT p.id, p.author, p.is_published AS "isPublished", p.published_at AS "publishedAt",
               p.cover_public_id AS "coverPublicId",
               COALESCE(t.title, '') AS title, COALESCE(t.slug, '') AS slug
        FROM posts p
        LEFT JOIN post_translations t ON t.post_id = p.id AND t.locale = 'es'
        ORDER BY p.published_at DESC NULLS LAST, p.id DESC`,
  );
}

export type PostAdmin = {
  id: number;
  coverPublicId: string | null;
  author: string;
  tags: string[];
  publishedAt: Date | null;
  isPublished: boolean;
  linkedinEmbedUrl: string | null;
  translations: {
    locale: string;
    slug: string;
    title: string;
    excerpt: string;
    bodyMd: string;
  }[];
};

export async function getPostAdmin(id: number): Promise<PostAdmin | null> {
  const post = await one<Row>(
    sql`SELECT id, cover_public_id AS "coverPublicId", author, tags, published_at AS "publishedAt",
               is_published AS "isPublished", linkedin_embed_url AS "linkedinEmbedUrl" FROM posts WHERE id = ${id} LIMIT 1`,
  );
  if (!post) return null;
  const translations = await safeRows(
    sql`SELECT locale, slug, title, excerpt, body_md AS "bodyMd" FROM post_translations WHERE post_id = ${id}`,
  );
  return { ...post, translations } as unknown as PostAdmin;
}

export async function savePost(input: {
  id?: number;
  coverPublicId: string | null;
  author: string;
  tags: string[];
  publishedAt: Date | null;
  isPublished: boolean;
  linkedinEmbedUrl: string | null;
  translations: { locale: string; slug: string; title: string; excerpt: string; bodyMd: string }[];
}): Promise<number | null> {
  const client = db();
  if (!client) return null;
  return client.transaction(async (tx) => {
    let id = input.id ?? 0;
    if (id) {
      await tx.execute(
        sql`UPDATE posts SET cover_public_id = ${input.coverPublicId}, author = ${input.author},
                tags = ${textArrayLiteral(input.tags)}::text[], published_at = ${input.publishedAt},
                is_published = ${input.isPublished}, linkedin_embed_url = ${input.linkedinEmbedUrl},
                updated_at = now() WHERE id = ${id}`,
      );
    } else {
      const result = await tx.execute(
        sql`INSERT INTO posts (cover_public_id, author, tags, published_at, is_published, linkedin_embed_url)
            VALUES (${input.coverPublicId}, ${input.author}, ${textArrayLiteral(input.tags)}::text[], ${input.publishedAt},
                ${input.isPublished}, ${input.linkedinEmbedUrl}) RETURNING id`,
      );
      id = Number((result.rows[0] as { id: number }).id);
    }
    for (const tr of input.translations) {
      await tx.execute(
        sql`DELETE FROM post_translations WHERE post_id = ${id} AND locale = ${tr.locale}`,
      );
      await tx.execute(
        sql`INSERT INTO post_translations (post_id, locale, slug, title, excerpt, body_md)
            VALUES (${id}, ${tr.locale}, ${tr.slug}, ${tr.title}, ${tr.excerpt}, ${tr.bodyMd})`,
      );
    }
    return id;
  });
}

export async function deletePost(id: number) {
  const client = db();
  if (!client) return false;
  await client.execute(sql`DELETE FROM posts WHERE id = ${id}`);
  return true;
}

export async function postSlugInUse(
  _locale: string,
  slug: string,
  excludePostId: number | null = null,
): Promise<boolean> {
  const row = await one<{ exists: boolean }>(
    sql`SELECT EXISTS (
            SELECT 1 FROM post_translations
            WHERE locale = 'es' AND slug = ${slug}
              AND (${excludePostId}::int IS NULL OR post_id <> ${excludePostId})
        ) AS exists`,
  );
  return Boolean(row?.exists);
}

/* ------------------------------------------------------------------ */
/* Paquetes de servicios                                              */
/* ------------------------------------------------------------------ */

/** Consulta de paquetes activos (se cachea en `listServicePlans`). */
async function loadServicePlans(): Promise<ServicePlan[]> {
  const rows = await safeRows<{
    id: number;
    serviceKey: string;
    priceCents: number;
    currency: string;
    billingPeriod: string;
    deliveryTime: string;
    badge: string;
    isFeatured: boolean;
    sortOrder: number;
    slug: string;
    name: string;
    tagline: string;
    includes: string[];
  }>(
    sql`SELECT p.id, p.service_key AS "serviceKey", p.price_cents AS "priceCents",
               p.currency, p.billing_period AS "billingPeriod",
               p.delivery_time AS "deliveryTime", p.badge,
               p.is_featured AS "isFeatured", p.sort_order AS "sortOrder",
               t.slug, t.name, t.tagline, t.includes
        FROM service_plans p
        JOIN service_plan_translations t ON t.plan_id = p.id AND t.locale = 'es'
        WHERE p.is_active = true
        ORDER BY p.sort_order ASC, p.id ASC`,
  );
  return rows as unknown as ServicePlan[];
}

const servicePlansCache = ttlCache(loadServicePlans, 5 * 60_000);

/** Paquetes activos con su traducción en español (público). */
export async function listServicePlans(serviceKey?: string): Promise<ServicePlan[]> {
  const plans = await servicePlansCache.get();
  return serviceKey ? plans.filter((plan) => plan.serviceKey === serviceKey) : plans;
}

export function invalidateServicePlansCache(): void {
  servicePlansCache.invalidate();
}

/** Paquetes con su traducción en español (panel). */
export async function listServicePlansAdmin() {
  return safeRows<{
    id: number;
    serviceKey: string;
    priceCents: number;
    currency: string;
    billingPeriod: string;
    deliveryTime: string;
    badge: string;
    isActive: boolean;
    isFeatured: boolean;
    sortOrder: number;
    slug: string;
    name: string;
    tagline: string;
    includes: string[];
  }>(
    sql`SELECT p.id, p.service_key AS "serviceKey", p.price_cents AS "priceCents",
               p.currency, p.billing_period AS "billingPeriod",
               p.delivery_time AS "deliveryTime", p.badge,
               p.is_active AS "isActive", p.is_featured AS "isFeatured",
               p.sort_order AS "sortOrder",
               COALESCE(t.slug, '') AS slug, COALESCE(t.name, '') AS name,
               COALESCE(t.tagline, '') AS tagline, COALESCE(t.includes, '{}') AS includes
        FROM service_plans p
        LEFT JOIN service_plan_translations t ON t.plan_id = p.id AND t.locale = 'es'
        ORDER BY p.sort_order ASC, p.id ASC`,
  );
}

export type ServicePlanAdmin = {
  id: number;
  serviceKey: string;
  priceCents: number;
  currency: string;
  billingPeriod: string;
  deliveryTime: string;
  badge: string;
  isActive: boolean;
  isFeatured: boolean;
  sortOrder: number;
  translations: {
    locale: string;
    slug: string;
    name: string;
    tagline: string;
    includes: string[];
  }[];
};

export async function getServicePlanAdmin(id: number): Promise<ServicePlanAdmin | null> {
  const plan = await one<Row>(
    sql`SELECT id, service_key AS "serviceKey", price_cents AS "priceCents", currency,
               billing_period AS "billingPeriod", delivery_time AS "deliveryTime", badge,
               is_active AS "isActive", is_featured AS "isFeatured", sort_order AS "sortOrder"
        FROM service_plans WHERE id = ${id} LIMIT 1`,
  );
  if (!plan) return null;
  const translations = await safeRows(
    sql`SELECT locale, slug, name, tagline, includes FROM service_plan_translations WHERE plan_id = ${id}`,
  );
  return { ...plan, translations } as unknown as ServicePlanAdmin;
}

/** Indica si un slug ya pertenece a otro paquete. */
export async function servicePlanSlugInUse(
  _locale: string,
  slug: string,
  excludePlanId: number | null = null,
): Promise<boolean> {
  const row = await one<{ exists: boolean }>(
    sql`SELECT EXISTS (
            SELECT 1 FROM service_plan_translations
            WHERE locale = 'es' AND slug = ${slug}
              AND (${excludePlanId}::int IS NULL OR plan_id <> ${excludePlanId})
        ) AS exists`,
  );
  return Boolean(row?.exists);
}

/** Paquete por su slug en español (para crear o actualizar sin duplicar). */
export async function findServicePlanBySlug(slug: string): Promise<number | null> {
  const row = await one<{ id: number }>(
    sql`SELECT plan_id AS id FROM service_plan_translations WHERE locale = 'es' AND slug = ${slug} LIMIT 1`,
  );
  return row ? Number(row.id) : null;
}

export async function saveServicePlan(input: {
  id?: number;
  serviceKey: string;
  priceCents: number;
  currency: string;
  billingPeriod: string;
  deliveryTime: string;
  badge: string;
  isActive: boolean;
  isFeatured: boolean;
  sortOrder: number;
  translations: {
    locale: string;
    slug: string;
    name: string;
    tagline: string;
    includes: string[];
  }[];
}): Promise<number | null> {
  const client = db();
  if (!client) return null;

  return client.transaction(async (tx) => {
    let id = input.id ?? 0;

    if (id) {
      await tx.execute(
        sql`UPDATE service_plans SET service_key = ${input.serviceKey},
                price_cents = ${input.priceCents}, currency = ${input.currency},
                billing_period = ${input.billingPeriod}, delivery_time = ${input.deliveryTime},
                badge = ${input.badge}, is_active = ${input.isActive},
                is_featured = ${input.isFeatured}, sort_order = ${input.sortOrder},
                updated_at = now()
            WHERE id = ${id}`,
      );
    } else {
      const result = await tx.execute(
        sql`INSERT INTO service_plans (service_key, price_cents, currency, billing_period,
                delivery_time, badge, is_active, is_featured, sort_order)
            VALUES (${input.serviceKey}, ${input.priceCents}, ${input.currency},
                ${input.billingPeriod}, ${input.deliveryTime}, ${input.badge},
                ${input.isActive}, ${input.isFeatured}, ${input.sortOrder})
            RETURNING id`,
      );
      id = Number((result.rows[0] as { id: number }).id);
    }

    for (const tr of input.translations) {
      await tx.execute(
        sql`DELETE FROM service_plan_translations WHERE plan_id = ${id} AND locale = ${tr.locale}`,
      );
      await tx.execute(
        sql`INSERT INTO service_plan_translations (plan_id, locale, slug, name, tagline, includes)
            VALUES (${id}, ${tr.locale}, ${tr.slug}, ${tr.name}, ${tr.tagline},
                ${textArrayLiteral(tr.includes)}::text[])`,
      );
    }

    return id;
  });
}

export async function deleteServicePlan(id: number) {
  const client = db();
  if (!client) return false;
  await client.execute(sql`DELETE FROM service_plans WHERE id = ${id}`);
  return true;
}

/**
 * Recuentos del panel en una sola consulta, para el endpoint de datos en vivo.
 * Devuelve ceros cuando no hay base de datos (getDb() === null).
 */
export async function countAdminStats(): Promise<LiveStats> {
  const row = await one<Record<keyof LiveStats, number>>(sql`
    SELECT
      (SELECT COUNT(*)::int FROM projects) AS projects,
      (SELECT COUNT(*)::int FROM posts) AS posts,
      (SELECT COUNT(*)::int FROM service_plans) AS plans,
      (SELECT COUNT(*)::int FROM leads WHERE status = 'new') AS "newLeads",
      (SELECT COUNT(*)::int FROM leads) AS leads,
      (SELECT COUNT(*)::int FROM leads WHERE status = 'contacted') AS "contactedLeads"
  `);
  return parseLiveStats(row) ?? { projects: 0, posts: 0, plans: 0, newLeads: 0, leads: 0, contactedLeads: 0 };
}

/* ------------------------------------------------------------------ */
/* Leads                                                               */
/* ------------------------------------------------------------------ */

export type LeadRow = {
  id: number;
  name: string;
  business: string;
  phone: string;
  email: string;
  service: string;
  message: string;
  channel: string;
  source: string;
  campaign: string;
  status: string;
  createdAt: string;
  updatedAt: string;
};

export async function createLead(data: {
  name: string;
  business: string;
  phone: string;
  email: string;
  service: string;
  message: string;
  channel: string;
  source: string;
  campaign: string;
}): Promise<number | null> {
  const client = db();
  if (!client) return null;
  const result = await client.execute(
    sql`INSERT INTO leads (name, business, phone, email, service, message, channel, source, campaign)
        VALUES (${data.name}, ${data.business}, ${data.phone}, ${data.email}, ${data.service},
                ${data.message}, ${data.channel}, ${data.source}, ${data.campaign})
        RETURNING id`,
  );
  return result.rows.length > 0 ? Number((result.rows[0] as { id: number }).id) : null;
}

export async function listLeads(): Promise<LeadRow[]> {
  return safeRows<LeadRow>(
    sql`SELECT id, name, business, phone, email, service, message, channel, source, campaign,
               status, created_at::text AS "createdAt", updated_at::text AS "updatedAt"
        FROM leads ORDER BY created_at DESC, id DESC`,
  );
}

export async function getLead(id: number): Promise<LeadRow | null> {
  return one<LeadRow>(
    sql`SELECT id, name, business, phone, email, service, message, channel, source, campaign,
               status, created_at::text AS "createdAt", updated_at::text AS "updatedAt"
        FROM leads WHERE id = ${id} LIMIT 1`,
  );
}

export async function updateLeadStatus(id: number, status: string): Promise<boolean> {
  const client = db();
  if (!client) return false;
  const result = await client.execute(
    sql`UPDATE leads SET status = ${status}, updated_at = now()
        WHERE id = ${id} RETURNING id`,
  );
  return result.rows.length > 0;
}

export async function deleteLead(id: number): Promise<boolean> {
  const client = db();
  if (!client) return false;
  const result = await client.execute(sql`DELETE FROM leads WHERE id = ${id} RETURNING id`);
  return result.rows.length > 0;
}

/** Recuento del embudo: leads por estado. */
export async function countLeadsByStatus(): Promise<Record<string, number>> {
  const rows = await safeRows<{ status: string; n: number }>(
    sql`SELECT status, COUNT(*)::int AS n FROM leads GROUP BY status`,
  );
  return Object.fromEntries(rows.map((row) => [row.status, Number(row.n)]));
}

/* Tarjetas para compartir en redes sociales */

export type SocialShareCardRecord = {
  entityType: string;
  entityId: string;
  config: Record<string, unknown>;
  updatedAt: string;
};

/** Lee una tarjeta concreta. Devuelve null si no existe o si la tabla aún no se migró. */
export async function getSocialShareCard(
  entityType: string,
  entityId = '',
): Promise<SocialShareCardRecord | null> {
  return one<SocialShareCardRecord>(
    sql`SELECT entity_type AS "entityType", entity_id AS "entityId",
               config, updated_at AS "updatedAt"
        FROM social_share_cards
        WHERE entity_type = ${entityType} AND entity_id = ${entityId}
        LIMIT 1`,
  );
}

export async function listSocialShareCards(): Promise<SocialShareCardRecord[]> {
  return safeRows<SocialShareCardRecord>(
    sql`SELECT entity_type AS "entityType", entity_id AS "entityId",
               config, updated_at AS "updatedAt"
        FROM social_share_cards
        ORDER BY updated_at DESC`,
  );
}

export async function saveSocialShareCard(
  entityType: string,
  entityId: string,
  config: Record<string, unknown>,
): Promise<boolean> {
  const client = db();
  if (!client) return false;
  try {
    await client.execute(
      sql`INSERT INTO social_share_cards (entity_type, entity_id, config, updated_at)
          VALUES (${entityType}, ${entityId}, ${JSON.stringify(config)}::jsonb, NOW())
          ON CONFLICT (entity_type, entity_id)
          DO UPDATE SET config = EXCLUDED.config, updated_at = NOW()`,
    );
    return true;
  } catch (error) {
    console.error('[db] no se pudo guardar la tarjeta social:', (error as Error).message);
    return false;
  }
}

export async function deleteSocialShareCard(
  entityType: string,
  entityId: string,
): Promise<boolean> {
  const client = db();
  if (!client) return false;
  try {
    await client.execute(
      sql`DELETE FROM social_share_cards
          WHERE entity_type = ${entityType} AND entity_id = ${entityId}`,
    );
    return true;
  } catch (error) {
    console.error('[db] no se pudo borrar la tarjeta social:', (error as Error).message);
    return false;
  }
}
