import { MainContextProvider } from "@main/contexts/main/MainContext";
import type { ReactNode } from "react";

export function MainProvider({ children }: Readonly<{ children: ReactNode }>) {
  return <MainContextProvider>{children}</MainContextProvider>;
}
