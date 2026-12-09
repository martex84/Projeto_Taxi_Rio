import type { UsuarioInterface } from "@main/domain/Usuario";
import {
  createContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

interface MainContext {
  user: UsuarioInterface | undefined;
  captarUsuario: () => UsuarioInterface | undefined;
  salvarUsuario: (user: UsuarioInterface) => void;
}

export const MainContext = createContext<MainContext>({} as MainContext);

export function MainContextProvider({
  children,
}: Readonly<{ children: ReactNode }>) {
  const [user, setUser] = useState<UsuarioInterface | undefined>();

  function salvarUsuario(user: UsuarioInterface): void {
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
