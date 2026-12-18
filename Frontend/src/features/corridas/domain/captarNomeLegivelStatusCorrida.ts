import { type STATUS_TYPES } from "@corridas/domain/dadosCorrida.interface";

export function captarNomeLegivelStatusCorrida(status: STATUS_TYPES): string {
  switch (status) {
    case "EM_ANDAMENTO":
      return "Em Andamento";

    case "CANCELADA":
      return "Cancelada";

    case "FINALIZADA":
      return "Finalizada";

    case "INICIADA":
      return "Iniciada";

    default: {
      throw new Error(
        "Não foi possível encontrar um nome para o status '" + status + "'",
      );
    }
  }
}
