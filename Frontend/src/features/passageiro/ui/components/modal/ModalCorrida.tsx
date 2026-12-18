import type { UsePassageiroHookInterface } from "@passageiro/hooks/usePassageiroHook";
import { ButtonCadastro } from "@passageiro/ui/components/buttonCadastro/ButtonCadastro";
import { Modal } from "@shared/ui/components/modal/Modal";
import type { UseModalHookInterface } from "@shared/ui/components/modal/useModalHook";

interface PropsInterface {
  hookModal: UseModalHookInterface;
  context: UsePassageiroHookInterface;
}

export function ModalCorrida(props: Readonly<PropsInterface>) {
  return (
    <Modal
      hook={props.hookModal}
      bottons={
        <ButtonCadastro context={props.context} hookModal={props.hookModal} />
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
            value={props.context.contextPassageiro.endereco?.atual.valor}
            onChange={(event) => {
              props.context.contextPassageiro.endereco.atual.cadastrar(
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
            value={props.context.contextPassageiro.endereco?.destino.valor}
            onChange={(event) => {
              props.context.contextPassageiro.endereco.destino.cadastrar(
                event.target.value,
              );
            }}
          />
        </div>
      </div>
    </Modal>
  );
}
