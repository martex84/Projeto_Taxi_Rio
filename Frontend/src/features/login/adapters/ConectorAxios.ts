import type { CadastroUsuariosInterface } from "@login/interfaces/cadastroUsuario";
import type { ConectorLogin } from "@login/ports/conectorLogin";
import type { UsuarioInterface } from "@main/domain/Usuario";
import { AxiosApi } from "@shared/services/axios-api";

export class ConectorAxios implements ConectorLogin {
  private readonly axioApi = new AxiosApi();

  async realizarLogin(email: string, senha: string): Promise<UsuarioInterface> {
    try {
      const login = (
        await this.axioApi.requisicao().post("/usuario/login", { email, senha })
      ).data as UsuarioInterface;

      return login;
    } catch (error) {
      this.axioApi.tratamentoErro(error);

      throw new Error("Falha ao realizar o login!");
    }
  }

  async cadastrarUsuario(
    usuario: CadastroUsuariosInterface,
  ): Promise<UsuarioInterface> {
    try {
      const { nome, email, senha, tipo } = usuario;

      const cadastro = (
        await this.axioApi.requisicao().post("/usuario/cadastro", {
          nome,
          email,
          senha,
          tipo,
        })
      ).data as UsuarioInterface;

      return cadastro;
    } catch (error) {
      this.axioApi.tratamentoErro(error);

      throw new Error("Falha ao realizar o cadastro do usuário!");
    }
  }
}
