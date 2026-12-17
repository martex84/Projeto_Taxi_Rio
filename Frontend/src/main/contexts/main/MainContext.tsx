import type { UsuarioInterface } from "@main/domain/Usuario";
import {
  createContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { ManipularLocalStorage } from "@shared/domains/manipularLocalStorage";
import { RedirecionamentoPorTipoUsuario } from "@shared/domains/RedirecionamentoPorTipoUsuario";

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
  const [token, setToken] = useState<string>("");
  const [callBack, setCallBack] = useState<() => void>();

  useEffect(() => {
    if (!token) {
      const manipularLocalStorage = new ManipularLocalStorage();

      const dadosLocalStorage = manipularLocalStorage.captarDadosUsuario();

      if (dadosLocalStorage) {
        setToken(dadosLocalStorage.token);

        salvarUsuario({
          nome: dadosLocalStorage.nome,
          tipo: dadosLocalStorage.tipo,
          token: dadosLocalStorage.token,
        });

        const redirecionamentoPorTipoUsuario =
          new RedirecionamentoPorTipoUsuario(dadosLocalStorage.tipo);

        if (location.href === location.origin + "/") {
          setCallBack(() =>
            redirecionamentoPorTipoUsuario.redirecionamenLocation(),
          );
        }
      }
    }
  }, [token]);

  useEffect(() => {
    if (callBack) {
      const callBackInterno = callBack;

      setCallBack(undefined);

      callBackInterno();
    }
  }, [callBack]);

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
