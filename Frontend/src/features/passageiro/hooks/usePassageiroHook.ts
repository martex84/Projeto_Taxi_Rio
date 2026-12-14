import { Context } from "@passageiro/context/passageiroContext";
import { useContext } from "react";

export function usePassageiroHook() {
  const context = useContext(Context);

  return {
    context,
  };
}
