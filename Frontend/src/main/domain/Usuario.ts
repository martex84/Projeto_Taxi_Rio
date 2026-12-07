import type { TipoUsuarioInterface } from "@shared/domains/TipoUsuario.interface";

export interface UsuarioInterface {
  nome: string;
  tipo: TipoUsuarioInterface;
  token: string;
}
