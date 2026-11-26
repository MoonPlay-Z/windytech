import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { leadSchema } from './validation';

const lead = (overrides: Record<string, unknown> = {}) => ({
  name: 'Cliente de prueba',
  service: 'GEO',
  message: 'Quiero aparecer en motores de IA.',
  ...overrides,
});

describe('solicitudes de servicio', () => {
  it('acepta una consulta con nombre y mensaje', () => {
    assert.equal(leadSchema.safeParse(lead()).success, true);
  });

  it('rechaza un nombre vacío', () => {
    assert.equal(leadSchema.safeParse(lead({ name: '' })).success, false);
  });

  it('rechaza un correo inválido', () => {
    assert.equal(leadSchema.safeParse(lead({ email: 'no-es-correo' })).success, false);
  });

  it('rechaza relleno del honeypot', () => {
    assert.equal(leadSchema.safeParse(lead({ website: 'spam' })).success, false);
  });
});
