import type { CadastroUsuariosInterface } from "@login/interfaces/cadastroUsuario";
import type { UsuarioInterface } from "@main/domain/Usuario";

export interface ConectorLogin {
  realizarLogin: (email: string, senha: string) => Promise<UsuarioInterface>;
  atualizarToken: (token: string) => Promise<UsuarioInterface>;
  cadastrarUsuario: (
    usuario: CadastroUsuariosInterface,
  ) => Promise<UsuarioInterface>;
}
