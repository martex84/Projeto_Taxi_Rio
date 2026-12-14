import type { CadastroCorridaInterface } from "@passageiro/domain/cadastroCorrida.interface";

export interface ConectorPassageiro {
  cadastrarCorrida: (dadosCorrida: CadastroCorridaInterface) => Promise<void>;
}
