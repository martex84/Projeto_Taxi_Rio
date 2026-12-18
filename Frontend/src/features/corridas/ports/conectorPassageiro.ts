import type { CadastroCorridaInterface } from "@corridas/domain/cadastroCorrida.interface";
import type { DadosCorridaInterface } from "@corridas/domain/dadosCorrida.interface";

export interface ConectorPassageiro {
  cadastrarCorrida: (dadosCorrida: CadastroCorridaInterface) => Promise<void>;
  buscarCorridas: () => Promise<DadosCorridaInterface[]>;
}
