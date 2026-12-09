import { type UseModalHookInterface } from "./useModalHook";
import { BsFillXCircleFill } from "react-icons/bs";
import type { ReactNode } from "react";
import "./css/modal.css";

interface PropsInterface {
  children: ReactNode;
  hook: UseModalHookInterface;
  bottons: ReactNode;
  titulo: string;
}

export function Modal(props: Readonly<PropsInterface>) {
  return (
    //Fundo
    <div
      className="container-background"
      style={{
        ...props.hook.context?.modal?.captarEstiloVisualizacao(),
      }}
    >
      {/*Container*/}
      <div className="container-modal">
        <div className="d-flex justify-content-between align-items-center header-modal">
          <h3>{props.titulo}</h3>
          <div>
            <button
              className="button-close"
              onClick={() =>
                props.hook.context?.modal.salvarVisualizacao("ESCONDER")
              }
            >
              <BsFillXCircleFill />
            </button>
          </div>
        </div>
        <div>
          {/*Corpo*/}
          <div className="body-modal">{props.children}</div>
        </div>
        <div className="footer-modal">{props.bottons}</div>
      </div>
    </div>
  );
}
