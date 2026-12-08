import loginHook from "@login/hooks/loginHook";
import { ContainerPrincipal } from "@shared/ui/components/containerPrincipal/ContainerPrincipal";
import { GeradorOpcoesTipoUsuario } from "@login/ui/components/GeradorOpcoesTipoUsuario";
import type { TipoUsuarioInterface } from "@shared/domains/TipoUsuario.interface";

export function Cadastro() {
  const tiposUsuario: TipoUsuarioInterface[] = ["MOTORISTA", "PASSAGEIRO"];

  const hook = loginHook();

  return (
    <ContainerPrincipal tituloContainer="Realize seu cadastro no Taxi.Rio">
      <div className="d-flex row justify-content-center g-3">
        <div className="">
          <label className="form-label" htmlFor="nomeForm">
            Nome
          </label>
          <input
            type="nome"
            className="form-control"
            id="nomeForm"
            aria-describedby="nomeHelp"
            onChange={(event) =>
              hook.dadosLogin.nome.gravarNome(event.target.value)
            }
          />
        </div>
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
            type="text"
            className="form-control"
            id="senhaForm"
            aria-describedby="senhaHelp"
            onChange={(event) =>
              hook.dadosLogin.senha.gravarSenha(event.target.value)
            }
          />
        </div>
        <div className="d-flex flex-column">
          <label className="form-label" htmlFor="tipoUsuario">
            Tipo Usuário
          </label>
          <select
            name="tipoUsuario"
            id="tipoUsuario"
            className="form-control"
            onChange={(event) =>
              hook.dadosLogin.tipo.gravarTipo(event.target.value)
            }
            defaultValue={""}
          >
            <option value="" key={"initial"}></option>
            <GeradorOpcoesTipoUsuario tipos={tiposUsuario} />
          </select>
        </div>
        <div className="d-flex flex-column gap-2">
          <button
            type="button"
            className="btn w-full textoAlerta button-login p-2"
            onClick={hook.cadastrarUsuario}
          >
            Cadastrar
          </button>
        </div>
      </div>
    </ContainerPrincipal>
  );
}
