import { rotas } from "@main/router/AppRouter";
import { ValidarTipoUsuario } from "@shared/domains/validarTipoUsuario";
import type { TipoUsuarioInterface } from "@shared/domains/TipoUsuario.interface";
import { type NavigateFunction } from "react-router-dom";
export class RedirecionamentoPorTipoUsuario {
  constructor(private readonly tipoUsuario: TipoUsuarioInterface) {
    if (!ValidarTipoUsuario(this.tipoUsuario))
      throw new Error("O tipo de usuário informação não está correto!");

    this.tipoUsuario = tipoUsuario;
  }
  private definirRota(tipoUsuario: TipoUsuarioInterface): string {
    let navegacao: string = "";

    if (tipoUsuario === "MOTORISTA") navegacao = rotas.motorista;
    else if (tipoUsuario === "PASSAGEIRO") navegacao = rotas.passageiro;

    return navegacao;
  }

  async redirecionamentoNavigate(navigate: NavigateFunction): Promise<void> {
    const navegacao: string = this.definirRota(this.tipoUsuario);

    await navigate(navegacao);
  }

  redirecionamenLocation(): void {
    const navegacao: string = this.definirRota(this.tipoUsuario);

    const link = window.location.origin + navegacao;

    window.location.replace(link);
  }
}
