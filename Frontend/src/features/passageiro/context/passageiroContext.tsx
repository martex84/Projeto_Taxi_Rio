import type { DadosCorridaInterface } from "@corridas/domain/dadosCorrida.interface";
import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export interface PassageiroContextInterface {
  endereco: {
    atual: {
      valor: string;
      cadastrar: (valor: string) => void;
    };
    destino: {
      valor: string;
      cadastrar: (valor: string) => void;
    };
  };
  // corridas: {
  //   cadastrarCorrida: (callBack: () => any) => Promise<void>;
  //   valores: DadosCorridaInterface[];
  // };
}

export const Context = createContext<PassageiroContextInterface>(
  {} as PassageiroContextInterface,
);

export function Provide({ children }: Readonly<{ children: ReactNode }>) {
  const [enderecoAtual, setEnderecoAtual] = useState<string>("");
  const [enderecoDestino, setEnderecoDestino] = useState<string>("");

  // const contextCorrida = useContext()

  function cadastrarEnderecoAtual(valor: string): void {
    setEnderecoAtual(valor);
  }
  function cadastrarEnderecoDestino(valor: string): void {
    setEnderecoDestino(valor);
  }

  async function cadastrarCorrida(callback: () => void): Promise<void> {
    if (!enderecoAtual)
      throw new Error("Não foi cadastrado o endereço inicial!");
    if (!enderecoDestino)
      throw new Error("Não foi cadastrado o endereço final!");

    //TODO: INCLUIR FUNÇÃO DE CADASTRO DE CORRIDA

    console.log("Cadastro feito com sucesso!");

    setEnderecoAtual("");
    setEnderecoDestino("");
    callback();
  }

  const memo: PassageiroContextInterface = useMemo(
    () => ({
      // corridas: {
      //   valores: corridas,
      //   cadastrarCorrida,
      // },
      endereco: {
        atual: {
          cadastrar: cadastrarEnderecoAtual,
          valor: enderecoAtual,
        },
        destino: {
          cadastrar: cadastrarEnderecoDestino,
          valor: enderecoDestino,
        },
      },
    }),
    [],
  );

  return <Context.Provider value={memo}>{children}</Context.Provider>;
}
