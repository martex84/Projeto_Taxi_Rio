import { ConectorAxios } from "@corridas/adapters/ConectorAxios";
import type { CadastroCorridaInterface } from "@corridas/domain/cadastroCorrida.interface";
import type { DadosCorridaInterface } from "@corridas/domain/dadosCorrida.interface";
import { MainContext } from "@main/contexts/main/MainContext";
import { PassageiroUseCase } from "@passageiro/useCases/passageiroUseCase";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export interface CorridasContextInterface {
  corridas: {
    valores: DadosCorridaInterface[];
    cadastrarCorrida: (
      cadastroCorrida: CadastroCorridaInterface,
      callback: () => void,
    ) => Promise<void>;
  };
}

export const Context = createContext<CorridasContextInterface>(
  {} as CorridasContextInterface,
);

export function Provide({ children }: Readonly<{ children: ReactNode }>) {
  const [corridas, setCorridas] = useState<DadosCorridaInterface[]>([]);

  const contexto = useContext(MainContext);

  useEffect(() => {
    if (!corridas.length && contexto.user)
      carregarCorridas()
        .then((corridasCaptadas) => {
          if (!corridasCaptadas)
            throw new Error("Falha ao tentar captar os dados das corridas");
          salvarCorridas(corridasCaptadas);
        })
        .catch((_error) => {
          throw new Error(_error);
        });
  }, [contexto, corridas]);

  function salvarCorridas(corridas: DadosCorridaInterface[]): void {
    setCorridas(corridas);
  }

  function carregarCorridas(): Promise<DadosCorridaInterface[]> {
    return new Promise<DadosCorridaInterface[]>((resolve, reject) => {
      try {
        const passageiroUseCase = new PassageiroUseCase(
          new ConectorAxios(contexto),
        );

        resolve(passageiroUseCase.buscarCorrida());
      } catch (error) {
        reject(error);
      }
    });
  }

  async function cadastrarCorrida(
    dadosCadastroCorrida: CadastroCorridaInterface,
    callback: () => void,
  ): Promise<void> {
    try {
      const passageiroUseCase = new PassageiroUseCase(
        new ConectorAxios(contexto),
      );

      await passageiroUseCase.cadastrarCorrida({
        destino: dadosCadastroCorrida.destino,
        inicio: dadosCadastroCorrida.inicio,
      });
    } catch (error) {
      const erroTratado = error as Error;

      console.error(JSON.stringify(erroTratado));

      throw new Error(erroTratado.message);
    }

    console.log("Cadastro feito com sucesso!");

    callback();

    await carregarCorridas();
  }

  const memo = useMemo<CorridasContextInterface>(() => {
    return {
      corridas: {
        valores: corridas,
        cadastrarCorrida,
      },
    };
  }, [corridas]);

  return <Context.Provider value={memo}>{children}</Context.Provider>;
}
