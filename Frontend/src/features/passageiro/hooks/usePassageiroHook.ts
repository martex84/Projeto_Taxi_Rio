import {
  Context as ContextCorridas,
  type CorridasContextInterface,
} from "@corridas/context/corridasContext";
import {
  Context as ContextPassageiro,
  type PassageiroContextInterface,
} from "@passageiro/context/passageiroContext";
import { useContext } from "react";

export interface UsePassageiroHookInterface {
  contextPassageiro: PassageiroContextInterface;
  contextCorridas: CorridasContextInterface;
}

export function usePassageiroHook(): UsePassageiroHookInterface {
  const contextPassageiro = useContext(ContextPassageiro);
  const contextCorridas = useContext(ContextCorridas);

  return {
    contextPassageiro,
    contextCorridas,
  };
}
