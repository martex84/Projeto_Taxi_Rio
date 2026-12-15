import type { UsuarioInterface } from "@main/domain/Usuario";
import { createContext, useMemo, useState, type ReactNode } from "react";
import { ManipularLocalStorage } from "@shared/domains/manipularLocalStorage";

export interface MainContextInterface {
  user: UsuarioInterface | undefined;
  captarUsuario: () => UsuarioInterface | undefined;
  salvarUsuario: (user: UsuarioInterface) => void;
}

export const MainContext = createContext<MainContextInterface>(
  {} as MainContextInterface,
);

export function MainContextProvider({
  children,
}: Readonly<{ children: ReactNode }>) {
  const [user, setUser] = useState<UsuarioInterface | undefined>();

  function salvarUsuario(user: UsuarioInterface): void {
    const manipularLocalStorage = new ManipularLocalStorage();

    manipularLocalStorage.salvarDadosUsuario(user);

    setUser(user);
  }

  function captarUsuario(): UsuarioInterface | undefined {
    return user;
  }

  const memo = useMemo(
    () => ({
      user,
      captarUsuario,
      salvarUsuario,
    }),
    [user],
  );

  return <MainContext.Provider value={memo}>{children}</MainContext.Provider>;
}
