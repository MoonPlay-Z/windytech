/** Etiquetas en español para los roles de administrador del panel. */
export const ROLE_LABELS: Record<string, string> = {
  OWNER: 'Propietario',
  EDITOR: 'Editor',
};

export const roleLabel = (role: string): string => ROLE_LABELS[role] ?? role;
