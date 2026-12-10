import { MainContext } from "@main/contexts/main/MainContext";
import { ConectorAxios } from "@passageiro/adapters/ConectorAxios";
import { PassageiroUseCase } from "@passageiro/useCases/passageiroUseCase";
import { useContext, useState } from "react";

interface UsePassageiroHook {
  cadastrarCorrida: (callback: () => void) => Promise<void>;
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
}

export function usePassageiroHook(): UsePassageiroHook {
  const [enderecoAtual, setEnderecoAtual] = useState<string>("");
  const [enderecoDestino, setEnderecoDestino] = useState<string>("");

  const contexto = useContext(MainContext);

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

      // TODO: Corrigir erro do token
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

  return {
    cadastrarCorrida,
    endereco: {
      atual: {
        valor: enderecoAtual,
        cadastrar: cadastrarEnderecoAtual,
      },
      destino: {
        valor: enderecoDestino,
        cadastrar: cadastrarEnderecoDestino,
      },
    },
  };
}
