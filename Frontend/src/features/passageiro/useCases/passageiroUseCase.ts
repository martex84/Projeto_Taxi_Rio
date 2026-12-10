import type { CadastroCorridaInterface } from "@passageiro/domain/cadastroCorrida.interface";
import type { ConectorPassageiro } from "@passageiro/ports/conectorPassageiro";

export class PassageiroUseCase {
  constructor(conectorPassageiro: ConectorPassageiro) {
    this.conectorPassageiro = conectorPassageiro;
  }

  conectorPassageiro: ConectorPassageiro;

  async cadastrarCorrida(
    dadosCorrida: CadastroCorridaInterface,
  ): Promise<void> {
    return await this.conectorPassageiro.cadastrarCorrida(dadosCorrida);
  }
}
