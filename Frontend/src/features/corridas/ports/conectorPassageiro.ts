import type { CadastroCorridaInterface } from "@corridas/domain/cadastroCorrida.interface";

export interface ConectorPassageiro {
  cadastrarCorrida: (dadosCorrida: CadastroCorridaInterface) => Promise<void>;
}
