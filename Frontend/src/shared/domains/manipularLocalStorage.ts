import type { UsuarioInterface } from "@main/domain/Usuario";

export class ManipularLocalStorage {
  private readonly nomeLocais = {
    dadosUsuario: "dados_usuario",
  };

  captarDadosUsuario(): UsuarioInterface | undefined {
    try {
      const dadosLocais = window.localStorage.getItem(
        this.nomeLocais.dadosUsuario,
      );

      if (!dadosLocais) return undefined;

      return JSON.parse(dadosLocais) as UsuarioInterface;
    } catch (error) {
      console.error("CAPTAR_DADOS_USUARIO", error);

      throw new Error((error as Error).message);
    }
  }

  salvarDadosUsuario(usuario: UsuarioInterface): void {
    try {
      if (!usuario) throw new Error("Não foi passado os dados do usuário!");

      window.localStorage.removeItem(this.nomeLocais.dadosUsuario);

      window.localStorage.setItem(
        this.nomeLocais.dadosUsuario,
        JSON.stringify(usuario),
      );
    } catch (error) {
      console.error("SALVAR_DADOS_USUARIO", error);

      throw new Error((error as Error).message);
    }
  }

  apagarDadosUsuario(): void {
    window.localStorage.removeItem(this.nomeLocais.dadosUsuario);
  }
}
