/**
 * Utilidades puras del sistema de actualización en vivo del panel.
 *
 * Viven en `lib` (y no en `scripts`) para poder probarlas con node:test sin
 * necesidad de DOM. El motor que toca el DOM está en `scripts/live-updates.ts`.
 */

export interface LiveStats {
  projects: number;
  posts: number;
  plans: number;
  newLeads: number;
  leads: number;
  contactedLeads: number;
}

export const EMPTY_LIVE_STATS: LiveStats = {
  projects: 0,
  posts: 0,
  plans: 0,
  newLeads: 0,
  leads: 0,
  contactedLeads: 0,
};

function toCount(value: unknown): number {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : 0;
  }
  return 0;
}

/** Convierte la respuesta del endpoint de métricas en un objeto seguro. */
export function parseLiveStats(payload: unknown): LiveStats | null {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return null;
  const data = payload as Record<string, unknown>;
  const stats = { ...EMPTY_LIVE_STATS };
  for (const key of Object.keys(stats) as (keyof LiveStats)[]) {
    stats[key] = toCount(data[key]);
  }
  return stats;
}

/** Solo se anima el valor cuando ha cambiado realmente. */
export function liveValueChanged(current: string | null, next: string): boolean {
  return (current ?? '').trim() !== next.trim();
}
