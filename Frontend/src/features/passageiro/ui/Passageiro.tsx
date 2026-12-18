import { ContainerPrincipal } from "@shared/ui/components/containerPrincipal/ContainerPrincipal";
import { BsFillPlusCircleFill } from "react-icons/bs";
import { Modal } from "@shared/ui/components/modal/Modal";
import { useModalHook } from "@shared/ui/components/modal/useModalHook";
import { usePassageiroHook } from "@passageiro/hooks/usePassageiroHook";
import "./css/passageiro.css";
import { Corrida } from "@passageiro/ui/components/corrida/Corrida";
import { ButtonCadastro } from "@passageiro/ui/components/buttonCadastro/ButtonCadastro";

export function Passageiro() {
  const hookModal = useModalHook();
  const passageiroHook = usePassageiroHook();

  const contextPassageiro = passageiroHook.contextPassageiro;
  const contextCorridas = passageiroHook.contextCorridas;

  return (
    <div>
      <ContainerPrincipal
        tituloContainer="Solicitar Nova Corrida"
        esconderIcone={true}
      >
        <div className="p-2 mt-3 border-top-1 border bottom-1 d-flex justify-content-between align-items-center">
          <span>Nova Corrida</span>
          <button
            className="rounded-circle iconInclude border-0 bg-transparent"
            onClick={() => {
              hookModal.context?.modal.salvarVisualizacao("MOSTRAR");
            }}
          >
            <BsFillPlusCircleFill size={"100%"} />
          </button>
        </div>
      </ContainerPrincipal>

      <div className="mt-4 mb-4"></div>

      <ContainerPrincipal
        tituloContainer="Minhas Corridas"
        esconderIcone={true}
      >
        <div className="p-2 h-100">
          {contextCorridas.corridas?.valores?.map((corrida, index) => {
            const ultimoItem =
              index + 1 === contextCorridas.corridas?.valores?.length;

            const className = !ultimoItem ? "mb-2" : "";

            const classLinhaSeparacao = !ultimoItem ? "linhaSeparacao" : "";
            return (
              <div
                className={className}
                key={index + "-" + corrida.inicio + "|" + corrida.destino}
              >
                <Corrida corrida={corrida} />
                <div className="containerLinhaSeparacao">
                  <div className={classLinhaSeparacao}></div>
                </div>
              </div>
            );
          })}
        </div>
        <Modal
          hook={hookModal}
          bottons={
            <ButtonCadastro context={passageiroHook} hookModal={hookModal} />
          }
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
                value={contextPassageiro.endereco?.atual.valor}
                onChange={(event) => {
                  contextPassageiro.endereco.atual.cadastrar(
                    event.target.value,
                  );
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
                value={contextPassageiro.endereco?.destino.valor}
                onChange={(event) => {
                  contextPassageiro.endereco.destino.cadastrar(
                    event.target.value,
                  );
                }}
              />
            </div>
          </div>
        </Modal>
      </ContainerPrincipal>
    </div>
  );
}
