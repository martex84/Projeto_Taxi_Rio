import { MainContext } from "@main/contexts/main/MainContext";
import { useContext } from "react";

export function mainHook() {
  const context = useContext(MainContext);

  return {
    mainContext: context,
  };
}
