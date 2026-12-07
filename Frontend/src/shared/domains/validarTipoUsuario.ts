import {
  TIPOS_USUARIOS,
  type TipoUsuarioInterface,
} from "@shared/domains/TipoUsuario.interface";

export function ValidarTipoUsuario(tipo: string): TipoUsuarioInterface {
  const tratamentoTipos = [...TIPOS_USUARIOS] as string[];

  if (!tratamentoTipos.includes(tipo))
    throw new Error("O tipo do usuário atual não é valido!");

  return tipo as TipoUsuarioInterface;
}
