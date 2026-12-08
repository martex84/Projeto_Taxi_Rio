import loginHook from "@login/hooks/loginHook";
import "./css/login.css";
import { ContainerPrincipal } from "@shared/ui/components/containerPrincipal/ContainerPrincipal";

export function Login() {
  const hook = loginHook();

  return (
    <ContainerPrincipal tituloContainer="Bem Vindo ao Taxi.Rio">
      <div className="d-flex row justify-content-center g-3">
        <div className="">
          <label className="form-label" htmlFor="emailForm">
            E-mail
          </label>
          <input
            type="email"
            className="form-control"
            id="emailForm"
            aria-describedby="emailHelp"
            onChange={(event) =>
              hook.dadosLogin.email.gravarEmail(event.target.value)
            }
          />
        </div>
        <div className="">
          <label className="form-label" htmlFor="senhaForm">
            Senha
          </label>
          <input
            type="password"
            className="form-control"
            id="senhaForm"
            aria-describedby="senhaHelp"
            onChange={(event) =>
              hook.dadosLogin.senha.gravarSenha(event.target.value)
            }
          />
          <div id="emailHelp" className="form-text d-none">
            E-mail ou senha inválido
          </div>
        </div>
        <div className="d-flex flex-column gap-2">
          <button
            type="button"
            className="btn w-full textoAlerta button-login p-2"
            onClick={() => hook.realizarLogin()}
          >
            Submit
          </button>
          <button
            type="button"
            className="btn w-full textoAlerta button-login"
            onClick={() => hook.seguirParaCadastro()}
          >
            Cadastrar Usuário
          </button>
        </div>
      </div>
    </ContainerPrincipal>
  );
}
