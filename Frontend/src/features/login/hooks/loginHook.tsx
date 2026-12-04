import { useState } from "react";
import { mainHook } from "@main/hooks/mainHook";
import { LoginUseCase } from "@login/useCases/LoginUsecase";
import { ConectorAxios } from "@login/adapters/ConectorAxios";
import { ValidarTipoUsuario } from "@shared/domains/validarTipoUsuario";
import { redirecionamentoPorTipoUsuario } from "@shared/domains/redirecionamentoPorTipoUsuario";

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
    token: {
      valor: string;
    };
  };
  realizarLogin: (email?: string, senha?: string) => void;
  validarUsuario: () => boolean;
}

export default function loginHook(): LoginHook {
  const [email, setEmail] = useState<string>("");
  const [senha, setSenha] = useState<string>("");
  const [token, setToken] = useState<string>("");

  const globalContext = mainHook().mainContext;

  function gravarEmail(email: string) {
    if (!email) throw new Error("O e-mail não foi passado!");

    setEmail(email);
  }

  function gravarSenha(senha: string) {
    if (!senha) throw new Error("A senha não foi passada!");

    setSenha(senha);
  }

  function gravarToken(token: string) {
    if (!token) throw new Error("O token não foi passado!");

    setToken(token);
  }

  async function realizarLogin() {
    if (!email) throw new Error("Não foi passado o e-mail para login!");
    if (!senha) throw new Error("Não foi passado a senha para login!");

    const loginUseCase = new LoginUseCase(new ConectorAxios());

    const usuario = await loginUseCase.realizarLogin(email, senha);

    try {
      const tipoValidado = ValidarTipoUsuario(usuario.tipo);

      gravarToken(usuario.token);
      setEmail("");
      setSenha("");

      globalContext.salvarUsuario({
        nome: usuario.nome,
        tipo: tipoValidado,
        token: usuario.token,
      });

      await redirecionamentoPorTipoUsuario(tipoValidado);
    } catch (error) {
      const erroTratado = error as Error;

      console.error(erroTratado);

      throw new Error(erroTratado.message);
    }
  }

  function validarUsuario(): boolean {
    return !!globalContext.captarUsuario();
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
      token: {
        valor: token,
      },
    },
    realizarLogin,
    validarUsuario,
  };
}
