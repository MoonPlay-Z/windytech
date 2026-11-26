/**
 * Caché en memoria de consultas caras (lecturas frecuentes que cambian poco).
 *
 * Dedupe las cargas concurrentes: si 10 peticiones llegan a la vez con la
 * caché fría, solo una va a la base de datos y las demás esperan esa promesa.
 * El proceso de Render es persistente, así que la caché sobrevive entre
 * peticiones; TTL corto + invalidación desde el panel evitan datos obsoletos.
 */
type Entry<T> = { at: number; value: T };

export function ttlCache<T>(load: () => Promise<T>, ttlMs: number) {
  let entry: Entry<T> | null = null;
  let pending: Promise<T> | null = null;

  return {
    async get(): Promise<T> {
      if (entry && Date.now() - entry.at < ttlMs) return entry.value;
      if (pending) return pending;
      pending = load()
        .then((value) => {
          entry = { at: Date.now(), value };
          return value;
        })
        .finally(() => {
          pending = null;
        });
      return pending;
    },
    invalidate(): void {
      entry = null;
    },
  };
}
