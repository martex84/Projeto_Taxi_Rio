import {
  type DadosErroInterface,
  Erros,
} from "@shared/domains/Erros.interface";
import axios, { AxiosError, type AxiosInstance } from "axios";
export class AxiosApi {
  requisicao(): AxiosInstance {
    return axios.create({
      baseURL: "http://localhost:3000",
      timeout: 10000,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }

  tratamentoErro(erro: any): Error | void {
    let erroTratado: DadosErroInterface | undefined;

    if (erro instanceof Erros) {
      const erroByErros = erro as Erros;

      erroTratado = {
        message: erroByErros.dadosErro.message,
        status: erroByErros.dadosErro.status,
        code: erroByErros.dadosErro.code,
      };
    } else if (erro instanceof AxiosError) {
      const erroByAxios = erro as AxiosError;

      erroTratado = {
        message: erroByAxios.message,
        status: erroByAxios.status?.toString(),
        code: erroByAxios.code,
      };
    } else if (erro instanceof Error) {
      erroTratado = {
        message: erro.message,
        code: "",
      };
    }

    if (!erroTratado) throw new Error("Falha ao tentar tratar o erro!");

    if (erroTratado.status === "401") {
      const linkBase = window.location.origin;

      window.location.replace(linkBase);
    } else return new Error(erroTratado.message, { cause: erroTratado.code });
  }
}
