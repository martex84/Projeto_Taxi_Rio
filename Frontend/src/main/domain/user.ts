import type { TipoUsuarioInterface } from "@shared/interfaces/usuarios";

export interface User {
  nome: string;
  tipo: TipoUsuarioInterface;
  token: string;
}
