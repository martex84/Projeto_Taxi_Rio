export const TIPOS_USUARIO = ['PASSAGEIRO', 'MOTORISTA'] as const;

export type TipoUsuarioType = (typeof TIPOS_USUARIO)[number];
