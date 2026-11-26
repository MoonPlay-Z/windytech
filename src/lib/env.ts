/** Acceso centralizado a variables de entorno del servidor. */

function read(name: string): string {
  // En Render las variables llegan por process.env. En `astro dev` Astro las
  // carga en import.meta.env, así que se usa como respaldo para probar local.
  const fromAstro = (import.meta as unknown as { env?: Record<string, unknown> }).env;
  const value = process.env[name] ?? fromAstro?.[name];
  if (typeof value !== 'string') return '';
  // Se quitan comillas externas (tokens con '#' pueden quedar truncados si el
  // valor se interpreta como comentado; defensa para envs pegadas con comillas).
  const unquoted = value.trim().replace(/^["'](.*)["']$/, '$1').trim();
  return unquoted;
}

export const serverEnv = {
  get databaseUrl() {
    return read('DATABASE_URL');
  },
  get sessionSecret() {
    const value = read('SESSION_SECRET');
    if (value) return value;
    if (read('NODE_ENV') === 'production') {
      throw new Error('SESSION_SECRET no está configurada. Defínela en el entorno antes de arrancar en producción.');
    }
    return 'windytech-dev-session-secret-change-me';
  },
  get siteUrl() {
    return (read('PUBLIC_SITE_URL') || 'https://windytech.studio').replace(/\/$/, '');
  },
  get cloudName() {
    return read('PUBLIC_CLOUDINARY_CLOUD_NAME');
  },
  get cloudinaryKey() {
    return read('CLOUDINARY_API_KEY');
  },
  get cloudinarySecret() {
    return read('CLOUDINARY_API_SECRET');
  },
  get bootstrapEmail() {
    return read('ADMIN_BOOTSTRAP_EMAIL');
  },
  get bootstrapPassword() {
    return read('ADMIN_BOOTSTRAP_PASSWORD');
  },
  get resendKey() {
    return read('RESEND_API_KEY');
  },
  /** Remitente de los correos (opcional: sin él, el aviso solo va al panel). */
  get mailFrom() {
    return read('MAIL_FROM');
  },
  get adminNotifyEmail() {
    return read('ADMIN_NOTIFICACION_EMAIL');
  },
  get isProduction() {
    return read('NODE_ENV') === 'production';
  },
};

export const SESSION_COOKIE = 'wt_admin';
export const SESSION_HOURS = 8;
