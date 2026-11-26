import type { APIRoute } from 'astro';
import { leadSchema, fieldErrors } from '../../lib/validation';
import { createLead } from '../../lib/db/queries';
import { clientIp, randomToken, rateLimit, sameOrigin } from '../../lib/security';
import { json, readJson } from '../../lib/api';

export const prerender = false;

/**
 * Alta de lead desde el formulario de contacto.
 * Es el único registro de las solicitudes de servicio del sitio.
 */
export const POST: APIRoute = async ({ request }) => {
  if (!sameOrigin(request)) return json({ error: 'Origen no permitido.' }, 403);

  const ip = clientIp(request);
  if (!rateLimit(`lead:${ip}`, 8, 10 * 60 * 1000)) {
    return json({ error: 'Demasiados envíos. Espera unos minutos.' }, 429);
  }

  const parsed = leadSchema.safeParse(await readJson(request));
  if (!parsed.success) {
    return json({ error: 'Revisa los datos del formulario.', fields: fieldErrors(parsed.error) }, 422);
  }

  const data = parsed.data;
  if (data.website) return json({ error: 'Solicitud rechazada.' }, 400);
  if (!data.phone && !data.email) {
    return json({ error: 'Indica un teléfono o un correo para poder responderte.' }, 422);
  }

  const leadId = await createLead({
    name: data.name,
    business: data.business,
    phone: data.phone,
    email: data.email,
    service: data.service,
    message: data.message,
    channel: data.channel,
    source: data.source,
    campaign: data.campaign,
  });

  if (!leadId) return json({ error: 'No se pudo registrar la consulta.' }, 503);

  // Identificador público para poder referenciar la solicitud por WhatsApp.
  return json({ ok: true, id: leadId, reference: randomToken(6) }, 201);
};
