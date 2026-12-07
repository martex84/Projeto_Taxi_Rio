import type { UsuarioInterface } from "@main/domain/Usuario";

export interface CadastroUsuariosInterface extends Omit<
  UsuarioInterface,
  "token"
> {
  email: string;
  senha: string;
}
