import type { UsePassageiroHookInterface } from "@passageiro/hooks/usePassageiroHook";
import type { UseModalHookInterface } from "@shared/ui/components/modal/useModalHook";

interface PropsInterface {
  hookModal: UseModalHookInterface;
  context: UsePassageiroHookInterface;
}

export function ButtonCadastro(props: Readonly<PropsInterface>) {
  return (
    <div className="container-button-cadastro">
      <button
        className="button-cadastro primary"
        onClick={async () => {
          await props.context.contextCorridas.corridas.cadastrarCorrida(
            {
              destino: props.context.contextPassageiro.endereco.destino.valor,
              inicio: props.context.contextPassageiro.endereco.atual.valor,
            },
            () => {
              props.hookModal.context?.modal.salvarVisualizacao("ESCONDER");
              props.context.contextPassageiro.endereco.limparCamposEndereco();
            },
          );
        }}
      >
        Criar
      </button>
      <button
        className="button-cadastro secundary"
        onClick={() => {
          props.hookModal.context?.modal.salvarVisualizacao("ESCONDER");
        }}
      >
        Cancelar
      </button>
      <div></div>
    </div>
  );
}
