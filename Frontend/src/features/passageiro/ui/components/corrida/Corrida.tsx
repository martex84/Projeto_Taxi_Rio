import type { DadosCorridaInterface } from "@corridas/domain/dadosCorrida.interface";
import { BsEye } from "react-icons/bs";
import "./corrida.css";
import { captarNomeLegivelStatusCorrida } from "@corridas/domain/captarNomeLegivelStatusCorrida";

interface PropsInterface {
  corrida: DadosCorridaInterface;
}

export function Corrida(props: Readonly<PropsInterface>) {
  function tratamentoEndereco() {
    return `${props.corrida.inicio} → ${props.corrida.inicio}`;
  }

  return (
    <div className="container d-flex align-items-center justify-content-between">
      <div className="">
        <div>{tratamentoEndereco()}</div>
        <div>{captarNomeLegivelStatusCorrida(props.corrida.status)}</div>
      </div>
      <button className="button-corrida">
        <BsEye />
      </button>
    </div>
  );
}
