import type { DadosCorridaInterface } from "@corridas/domain/dadosCorrida.interface";
import { createContext, useMemo, useState, type ReactNode } from "react";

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
    limparCamposEndereco: () => void;
  };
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

  function limparCamposEndereco(): void {
    setEnderecoAtual("");
    setEnderecoDestino("");
  }

  const memo: PassageiroContextInterface = useMemo(
    () => ({
      endereco: {
        atual: {
          cadastrar: cadastrarEnderecoAtual,
          valor: enderecoAtual,
        },
        destino: {
          cadastrar: cadastrarEnderecoDestino,
          valor: enderecoDestino,
        },
        limparCamposEndereco,
      },
    }),
    [enderecoAtual, enderecoDestino],
  );

  return <Context.Provider value={memo}>{children}</Context.Provider>;
}
