import { useContext } from "react";
import {
  Context,
  type GenericComponentsInterface,
} from "@main/contexts/genericComponents/GenericComponentsContext";

export interface UseModalHookInterface {
  context: GenericComponentsInterface;
}

export function useModalHook(): UseModalHookInterface {
  const context = useContext(Context);

  return {
    context,
  };
}
