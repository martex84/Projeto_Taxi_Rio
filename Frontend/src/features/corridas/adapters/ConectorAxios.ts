import type { CadastroCorridaInterface } from "@corridas/domain/cadastroCorrida.interface";
import type { ConectorPassageiro } from "@corridas/ports/conectorPassageiro";
import { AxiosApi } from "@shared/services/axios-api";
import { type MainContextInterface } from "@main/contexts/main/MainContext";
import { Erros } from "@shared/domains/Erros.interface";
import type { DadosCorridaInterface } from "@corridas/domain/dadosCorrida.interface";
import type { UsuarioInterface } from "@main/domain/Usuario";

export class ConectorAxios implements ConectorPassageiro {
  constructor(private readonly contexto: MainContextInterface) {}

  private readonly axioApi = new AxiosApi();

  private captarDadosUsuario(): UsuarioInterface {
    try {
      const dadosUsuario = this.contexto.captarUsuario();

      if (!dadosUsuario) {
        throw new Erros({
          message: "Falha ao tentar localizar os dados do usuario",
          status: "401",
        });
      }

      return dadosUsuario;
    } catch (_error) {
      this.axioApi.tratamentoErro(_error);

      throw new Error("Falha ao cadastrar a corrida!");
    }
  }

  async cadastrarCorrida(
    dadosCorrida: CadastroCorridaInterface,
  ): Promise<void> {
    try {
      const dadosUsuario = this.captarDadosUsuario();

      const { destino, inicio } = dadosCorrida;

      await this.axioApi.requisicao().post(
        "/corrida/cadastro",
        { inicio, destino },
        {
          headers: {
            Authorization: "Bearer " + dadosUsuario?.token,
          },
        },
      );
    } catch (_error) {
      this.axioApi.tratamentoErro(_error);

      throw new Error("Falha ao cadastrar a corrida!");
    }
  }

  async buscarCorridas(): Promise<DadosCorridaInterface[]> {
    try {
      const dadosUsuario = this.captarDadosUsuario();

      const dadosCorrida: any[] | undefined = (
        await this.axioApi.requisicao().get("/corrida/consulta", {
          headers: {
            Authorization: "Bearer " + dadosUsuario?.token,
          },
        })
      ).data;

      if (!dadosCorrida || !Array.isArray(dadosCorrida))
        throw new Error("Os dados vieram vazios!");

      return dadosCorrida;
    } catch (error) {
      throw this.axioApi.tratamentoErro(
        error,
        "Falha ao consultar os dados da corrida!",
      );
    }
  }
}
