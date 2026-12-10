import type { CadastroCorridaInterface } from "@passageiro/domain/cadastroCorrida.interface";
import type { ConectorPassageiro } from "@passageiro/ports/conectorPassageiro";
import { AxiosApi } from "@shared/services/axios-api";
import { type MainContextInterface } from "@main/contexts/main/MainContext";
import { Erros } from "@shared/domains/Erros.interface";

export class ConectorAxios implements ConectorPassageiro {
  constructor(private readonly contexto: MainContextInterface) {}

  private readonly axioApi = new AxiosApi();

  async cadastrarCorrida(
    dadosCorrida: CadastroCorridaInterface,
  ): Promise<void> {
    try {
      const dadosUsuario = this.contexto.captarUsuario();

      if (!dadosUsuario) {
        throw new Erros({
          message: "Falha ao tentar localizar os dados do usuario",
          status: "401",
        });
      }

      const { destino, inicio } = dadosCorrida;

      //       {
      //     "motorista": "",
      //     "usuario": "2",
      //     "status": "EM_ABERTO",
      //     "inicio": "XXX",
      //     "destino": "YYY"
      // }

      await this.axioApi.requisicao().post(
        "/corrida/cadastro",
        { inicio, destino },
        {
          headers: {
            Authorization: "Bearer " + this.contexto.captarUsuario()?.token,
          },
        },
      );
    } catch (error) {
      this.axioApi.tratamentoErro(error);

      throw new Error("Falha ao cadastrar a corrida!");
    }
  }
}
