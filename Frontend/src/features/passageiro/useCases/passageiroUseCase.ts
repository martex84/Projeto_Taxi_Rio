import type { CadastroCorridaInterface } from "@corridas/domain/cadastroCorrida.interface";
import type { DadosCorridaInterface } from "@corridas/domain/dadosCorrida.interface";
import type { ConectorPassageiro } from "@corridas/ports/conectorPassageiro";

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

  async buscarCorrida(): Promise<DadosCorridaInterface[]> {
    return await this.conectorPassageiro.buscarCorridas();
  }
}
