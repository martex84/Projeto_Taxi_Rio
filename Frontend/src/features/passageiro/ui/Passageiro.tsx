import { ContainerPrincipal } from "@shared/ui/components/containerPrincipal/ContainerPrincipal";
import { BsFillPlusCircleFill } from "react-icons/bs";
import { Modal } from "@shared/ui/components/modal/Modal";
import { useModalHook } from "@shared/ui/components/modal/useModalHook";
import { usePassageiroHook } from "@passageiro/hooks/usePassageiroHook";
import "./css/passageiro.css";

export function Passageiro() {
  const hookModal = useModalHook();
  const hookPassageiro = usePassageiroHook();

  const buttonsCadastro = () => {
    return (
      <div className="container-button-cadastro">
        <button
          className="button-cadastro primary"
          onClick={async () => {
            await hookPassageiro.cadastrarCorrida(() =>
              hookModal.context?.modal.salvarVisualizacao("ESCONDER"),
            );
          }}
        >
          Criar
        </button>
        <button
          className="button-cadastro secundary"
          onClick={() => {
            hookModal.context?.modal.salvarVisualizacao("ESCONDER");
          }}
        >
          Cancelar
        </button>
        <div></div>
      </div>
    );
  };

  return (
    <div>
      <ContainerPrincipal tituloContainer="Corridas" esconderIcone={true}>
        <div className="mt-3 border-top-1 border bottom-1 d-flex justify-content-between align-items-center">
          <span>Nova Corrida</span>
          <button
            className="rounded-circle iconInclude border-0 bg-transparent"
            onClick={() => {
              hookModal.context?.modal.salvarVisualizacao("MOSTRAR");
            }}
          >
            <BsFillPlusCircleFill size={"100%"} className="p-2" />
          </button>
        </div>
        <div className="p-2">Histórico</div>
        <Modal
          hook={hookModal}
          bottons={buttonsCadastro()}
          titulo="Cadastrar Corrida"
        >
          <div className="container d-flex gap-3 flex-column">
            <div className="form-field">
              <label htmlFor="edAtual" className="form-label">
                Enderenço atual
              </label>
              <input
                type="text"
                className="form-control"
                id="edAtual"
                placeholder="Rua X - nº 0"
                value={hookPassageiro.endereco?.atual.valor}
                onChange={(event) => {
                  hookPassageiro.endereco.atual.cadastrar(event.target.value);
                }}
              />
            </div>

            <div className="form-field">
              <label htmlFor="edDestino" className="form-label">
                Endereço destino
              </label>
              <input
                type="text"
                className="form-control"
                id="edDestino"
                placeholder="Rua X - nº 0"
                value={hookPassageiro.endereco?.destino.valor}
                onChange={(event) => {
                  hookPassageiro.endereco.destino.cadastrar(event.target.value);
                }}
              />
            </div>
          </div>
        </Modal>
      </ContainerPrincipal>
    </div>
  );
}
