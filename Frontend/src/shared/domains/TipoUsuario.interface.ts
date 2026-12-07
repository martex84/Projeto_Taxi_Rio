export const TIPOS_USUARIOS = ["PASSAGEIRO", "MOTORISTA"] as const;
export type TipoUsuarioInterface = (typeof TIPOS_USUARIOS)[number];
