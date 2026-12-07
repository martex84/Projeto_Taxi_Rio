import type { CadastroUsuariosInterface } from "@login/interfaces/cadastroUsuario";
import type { ConectorLogin } from "@login/ports/conectorLogin";
import type { UsuarioInterface } from "@main/domain/Usuario";

interface LoginUseCaseInterface {
  realizarLogin: (email: string, senha: string) => Promise<UsuarioInterface>;
  cadastrarUsuario: (
    usuario: CadastroUsuariosInterface,
  ) => Promise<UsuarioInterface>;
}

export class LoginUseCase implements LoginUseCaseInterface {
  constructor(conectorLogin: ConectorLogin) {
    this.conectorLogin = conectorLogin;
  }

  conectorLogin: ConectorLogin;

  async realizarLogin(email: string, senha: string): Promise<UsuarioInterface> {
    return this.conectorLogin.realizarLogin(email, senha);
  }

  async cadastrarUsuario(
    usuario: CadastroUsuariosInterface,
  ): Promise<UsuarioInterface> {
    return this.conectorLogin.cadastrarUsuario(usuario);
  }
}
