import { useEffect, useState } from "react";
import { mainHook } from "@main/hooks/mainHook";
import { LoginUseCase } from "@login/useCases/LoginUsecase";
import { ConectorAxios } from "@login/adapters/ConectorAxios";
import { ValidarTipoUsuario } from "@shared/domains/validarTipoUsuario";
import { RedirecionamentoPorTipoUsuario } from "@shared/domains/RedirecionamentoPorTipoUsuario";
import { useNavigate } from "react-router-dom";
import { rotas } from "@main/router/AppRouter";
import type { TipoUsuarioInterface } from "@shared/domains/TipoUsuario.interface";
import { ManipularLocalStorage } from "@shared/domains/manipularLocalStorage";

export interface LoginHook {
  dadosLogin: {
    email: {
      valor: string;
      gravarEmail: (email: string) => void;
    };
    senha: {
      valor: string;
      gravarSenha: (senha: string) => void;
    };
    nome: {
      valor: string;
      gravarNome: (nome: string) => void;
    };
    tipo: {
      valor: TipoUsuarioInterface | undefined;
      gravarTipo: (tipo: string) => void;
    };
    token: {
      valor: string;
    };
  };
  realizarLogin: (email?: string, senha?: string) => Promise<void>;
  seguirParaCadastro: () => Promise<void>;
  cadastrarUsuario: () => Promise<void>;
}

export default function loginHook(): LoginHook {
  const [email, setEmail] = useState<string>("");
  const [senha, setSenha] = useState<string>("");
  const [nome, setNome] = useState<string>("");
  const [tipo, setTipo] = useState<TipoUsuarioInterface | undefined>();
  const [token, setToken] = useState<string>("");
  // const [callBack, setCallback] = useState<() => void>();

  const navigation = useNavigate();

  const globalContext = mainHook().mainContext;

  // useEffect(() => {
  //   if (!token) {
  //     const manipularLocalStorage = new ManipularLocalStorage();

  //     const dadosLocalStorage = manipularLocalStorage.captarDadosUsuario();

  //     if (dadosLocalStorage) {
  //       setToken(dadosLocalStorage.token);

  //       globalContext.salvarUsuario({
  //         nome: dadosLocalStorage.nome,
  //         tipo: dadosLocalStorage.tipo,
  //         token: dadosLocalStorage.token,
  //       });

  //       setCallback(
  //         void redirecionamentoPorTipoUsuario(
  //           dadosLocalStorage.tipo,
  //           navigation,
  //         ),
  //       );
  //     }
  //   }
  // }, [token]);

  // useEffect(() => {
  //   if (callBack) {
  //     const callBackInterno = callBack;

  //     setCallback(undefined);

  //     callBackInterno();
  //   }
  // }, [callBack]);

  function gravarEmail(email: string) {
    setEmail(email);
  }

  function gravarNome(nome: string) {
    setNome(nome);
  }

  function gravarTipo(tipo: string) {
    if (tipo) {
      const tipoValidado = ValidarTipoUsuario(tipo);

      setTipo(tipoValidado);
    }
  }

  function gravarSenha(senha: string) {
    setSenha(senha);
  }

  function gravarToken(token: string) {
    if (!token) throw new Error("O token não foi passado!");

    setToken(token);
  }

  async function realizarLogin() {
    if (!email) throw new Error("Não foi passado o e-mail para login!");
    if (!senha) throw new Error("Não foi passado a senha para login!");

    try {
      const loginUseCase = new LoginUseCase(new ConectorAxios());

      const usuario = await loginUseCase.realizarLogin(email, senha);

      const tipoValidado = ValidarTipoUsuario(usuario.tipo);

      gravarToken(usuario.token);
      setEmail("");
      setSenha("");

      globalContext.salvarUsuario({
        nome: usuario.nome,
        tipo: tipoValidado,
        token: usuario.token,
      });

      const redirecionamentoPorTipoUsuario = new RedirecionamentoPorTipoUsuario(
        tipoValidado,
      );

      await redirecionamentoPorTipoUsuario.redirecionamentoNavigate(navigation);
    } catch (error) {
      const erroTratado = error as Error;

      console.error(erroTratado);

      throw new Error(erroTratado.message);
    }
  }

  async function seguirParaCadastro() {
    await navigation(rotas.cadastro);
  }
  // TODO: Criar método para validar os campos no domain
  async function cadastrarUsuario() {
    if (!nome) throw new Error("O nome do usuário não foi preenchido!");
    if (!email) throw new Error("O e-mail do usuário não foi preenchido!");
    if (!senha) throw new Error("A senha do usuário não foi preenchido!");
    if (!tipo) throw new Error("O tipo do usuário não foi escohido");

    const loginUseCase = new LoginUseCase(new ConectorAxios());

    try {
      const usuario = await loginUseCase.cadastrarUsuario({
        email,
        nome,
        senha,
        tipo,
      });

      globalContext.salvarUsuario({
        nome: usuario.nome,
        tipo,
        token: usuario.token,
      });

      const redirecionamentoPorTipoUsuario = new RedirecionamentoPorTipoUsuario(
        tipo,
      );

      await redirecionamentoPorTipoUsuario.redirecionamentoNavigate(navigation);
    } catch (error) {
      const erroTratado = error as Error;

      console.error(erroTratado);

      throw new Error(erroTratado.message);
    }
  }

  return {
    dadosLogin: {
      email: {
        valor: email,
        gravarEmail,
      },
      senha: {
        valor: senha,
        gravarSenha,
      },
      nome: {
        valor: nome,
        gravarNome,
      },
      tipo: {
        valor: tipo,
        gravarTipo,
      },
      token: {
        valor: token,
      },
    },
    realizarLogin,
    seguirParaCadastro,
    cadastrarUsuario,
  };
}
