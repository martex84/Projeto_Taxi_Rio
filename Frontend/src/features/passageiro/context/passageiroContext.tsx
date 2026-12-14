import { ConectorAxios } from "@corridas/adapters/ConectorAxios";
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
  corridas: {
    cadastrarCorrida: (callBack: () => any) => Promise<void>;
    valores: DadosCorridaInterface[];
  };
}

export const Context = createContext<PassageiroContextInterface>(
  {} as PassageiroContextInterface,
);

export function Provide({ children }: Readonly<{ children: ReactNode }>) {
  const [enderecoAtual, setEnderecoAtual] = useState<string>("");
  const [enderecoDestino, setEnderecoDestino] = useState<string>("");
  const [corridas, setCorridas] = useState<DadosCorridaInterface[]>([]);

  const contexto = useContext(MainContext);

  useEffect(() => {
    console.log("Teste");
  }, []);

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

    try {
      const passageiroUseCase = new PassageiroUseCase(
        new ConectorAxios(contexto),
      );

      await passageiroUseCase.cadastrarCorrida({
        destino: enderecoDestino,
        inicio: enderecoAtual,
      });
    } catch (error) {
      const erroTratado = error as Error;

      console.error(JSON.stringify(erroTratado));

      throw new Error(erroTratado.message);
    }

    console.log("Cadastro feito com sucesso!");

    setEnderecoAtual("");
    setEnderecoDestino("");
    callback();
  }

  const memo: PassageiroContextInterface = useMemo(
    () => ({
      corridas: {
        valores: corridas,
        cadastrarCorrida,
      },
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
