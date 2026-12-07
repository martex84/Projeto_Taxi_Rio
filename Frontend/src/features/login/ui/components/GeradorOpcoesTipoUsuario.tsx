import { tratamentoNome } from "@shared/domains/tratamentoNome";
import type { TipoUsuarioInterface } from "@shared/domains/TipoUsuario.interface";

interface PropsInterface {
  tipos: TipoUsuarioInterface[];
}

export function GeradorOpcoesTipoUsuario(props: Readonly<PropsInterface>) {
  return (
    <>
      {props.tipos.map((tipo) => (
        <option value={tipo} key={tipo}>
          {tratamentoNome(tipo)}
        </option>
      ))}
    </>
  );
}
