export const STATUS = [
  "EM_ANDAMENTO",
  "INICIADA",
  "CANCELADA",
  "FINALIZADA",
] as const;

export type STATUS_TYPES = (typeof STATUS)[number];

export interface DadosCorridaInterface {
  usuario: string;
  motorista: string;
  status: STATUS_TYPES;
  inicio: string;
  destino: string;
  criacao?: Date;
  atualizacao?: Date;
}
