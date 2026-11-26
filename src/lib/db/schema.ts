import {
  boolean,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  primaryKey,
  serial,
  text,
  timestamp,
  uniqueIndex,
} from 'drizzle-orm/pg-core';

export const localeEnum = pgEnum('locale', ['es', 'en']);
export const adminRoleEnum = pgEnum('admin_role', ['OWNER', 'EDITOR']);

export const projects = pgTable('projects', {
  id: serial('id').primaryKey(),
  year: integer('year'),
  clientName: text('client_name').notNull().default(''),
  clientApproved: boolean('client_approved').notNull().default(false),
  services: text('services').array().notNull().default([]),
  coverPublicId: text('cover_public_id'),
  isPublished: boolean('is_published').notNull().default(false),
  sortOrder: integer('sort_order').notNull().default(0),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});

export const projectTranslations = pgTable(
  'project_translations',
  {
    id: serial('id').primaryKey(),
    projectId: integer('project_id')
      .notNull()
      .references(() => projects.id, { onDelete: 'cascade' }),
    locale: localeEnum('locale').notNull(),
    slug: text('slug').notNull(),
    title: text('title').notNull(),
    summary: text('summary').notNull().default(''),
    descriptionMd: text('description_md').notNull().default(''),
  },
  (table) => [
    uniqueIndex('project_translations_locale_slug_idx').on(table.locale, table.slug),
    index('project_translations_project_idx').on(table.projectId),
  ],
);

export const projectImages = pgTable(
  'project_images',
  {
    id: serial('id').primaryKey(),
    projectId: integer('project_id')
      .notNull()
      .references(() => projects.id, { onDelete: 'cascade' }),
    cloudinaryPublicId: text('cloudinary_public_id').notNull(),
    alt: text('alt').notNull().default(''),
    position: integer('position').notNull().default(0),
  },
  (table) => [index('project_images_project_idx').on(table.projectId)],
);

export const posts = pgTable('posts', {
  id: serial('id').primaryKey(),
  coverPublicId: text('cover_public_id'),
  author: text('author').notNull().default('Windytech'),
  tags: text('tags').array().notNull().default([]),
  publishedAt: timestamp('published_at', { withTimezone: true }),
  isPublished: boolean('is_published').notNull().default(false),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  /** URL del embed de LinkedIn a integrar en la publicación (feed/update/...). */
  linkedinEmbedUrl: text('linkedin_embed_url'),
});

export const postTranslations = pgTable(
  'post_translations',
  {
    id: serial('id').primaryKey(),
    postId: integer('post_id')
      .notNull()
      .references(() => posts.id, { onDelete: 'cascade' }),
    locale: localeEnum('locale').notNull(),
    slug: text('slug').notNull(),
    title: text('title').notNull(),
    excerpt: text('excerpt').notNull().default(''),
    bodyMd: text('body_md').notNull().default(''),
  },
  (table) => [
    uniqueIndex('post_translations_locale_slug_idx').on(table.locale, table.slug),
    index('post_translations_post_idx').on(table.postId),
  ],
);

/* Paquetes de servicios (planes que el cliente puede contratar) */
export const servicePlans = pgTable(
  'service_plans',
  {
    id: serial('id').primaryKey(),
    /** Clave del servicio estático relacionado (seo, geo, web, landing...). */
    serviceKey: text('service_key').notNull().default(''),
    priceCents: integer('price_cents').notNull().default(0),
    currency: text('currency').notNull().default('USD'),
    /** one_time | monthly | yearly */
    billingPeriod: text('billing_period').notNull().default('one_time'),
    /** Tiempo de aplicación: "2 a 4 semanas". */
    deliveryTime: text('delivery_time').notNull().default(''),
    badge: text('badge').notNull().default(''),
    isActive: boolean('is_active').notNull().default(true),
    isFeatured: boolean('is_featured').notNull().default(false),
    sortOrder: integer('sort_order').notNull().default(0),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index('service_plans_active_idx').on(table.isActive)],
);

export const servicePlanTranslations = pgTable(
  'service_plan_translations',
  {
    id: serial('id').primaryKey(),
    planId: integer('plan_id')
      .notNull()
      .references(() => servicePlans.id, { onDelete: 'cascade' }),
    locale: localeEnum('locale').notNull(),
    slug: text('slug').notNull(),
    name: text('name').notNull(),
    tagline: text('tagline').notNull().default(''),
    /** Contenido del paquete, una línea por punto. */
    includes: text('includes').array().notNull().default([]),
  },
  (table) => [
    uniqueIndex('service_plan_translations_locale_slug_idx').on(table.locale, table.slug),
    index('service_plan_translations_plan_idx').on(table.planId),
  ],
);

export const media = pgTable('media', {
  id: serial('id').primaryKey(),
  publicId: text('public_id').notNull().unique(),
  url: text('url').notNull(),
  format: text('format').notNull().default(''),
  width: integer('width'),
  height: integer('height'),
  bytes: integer('bytes'),
  folder: text('folder').notNull().default(''),
  alt: text('alt').notNull().default(''),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});

export const adminUsers = pgTable(
  'admin_users',
  {
    id: serial('id').primaryKey(),
    email: text('email').notNull().unique(),
    passwordHash: text('password_hash').notNull(),
    role: adminRoleEnum('role').notNull().default('EDITOR'),
    isActive: boolean('is_active').notNull().default(true),
    createdBy: integer('created_by'),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index('admin_users_role_idx').on(table.role)],
);

export const sessions = pgTable(
  'sessions',
  {
    id: serial('id').primaryKey(),
    tokenHash: text('token_hash').notNull().unique(),
    adminId: integer('admin_id')
      .notNull()
      .references(() => adminUsers.id, { onDelete: 'cascade' }),
    expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
    ipHash: text('ip_hash').notNull().default(''),
    userAgent: text('user_agent').notNull().default(''),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index('sessions_admin_idx').on(table.adminId)],
);

/* Leads: consultas recibidas por el formulario de contacto. */
export const leads = pgTable(
  'leads',
  {
    id: serial('id').primaryKey(),
    name: text('name').notNull(),
    business: text('business').notNull().default(''),
    phone: text('phone').notNull().default(''),
    email: text('email').notNull().default(''),
    service: text('service').notNull().default(''),
    message: text('message').notNull().default(''),
    channel: text('channel').notNull().default('web'),
    source: text('source').notNull().default(''),
    campaign: text('campaign').notNull().default(''),
    status: text('status').notNull().default('new'),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index('leads_status_idx').on(table.status),
    index('leads_created_idx').on(table.createdAt),
  ],
);

export const auditLog = pgTable(
  'audit_log',
  {
    id: serial('id').primaryKey(),
    actorId: integer('actor_id'),
    action: text('action').notNull(),
    entity: text('entity').notNull(),
    entityId: text('entity_id').notNull().default(''),
    diff: jsonb('diff').$type<Record<string, unknown>>(),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index('audit_log_created_idx').on(table.createdAt)],
);

export const settings = pgTable('settings', {
  key: text('key').primaryKey(),
  value: text('value').notNull().default(''),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});

/**
 * Tarjetas para compartir en redes sociales.
 * `entityType` puede ser global o service; `entityId` es el slug del servicio
 * (vacío para la tarjeta global).
 */
export const socialShareCards = pgTable(
  'social_share_cards',
  {
    entityType: text('entity_type').notNull(),
    entityId: text('entity_id').notNull().default(''),
    config: jsonb('config').$type<Record<string, unknown>>().notNull().default({}),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [primaryKey({ columns: [table.entityType, table.entityId] })],
);
