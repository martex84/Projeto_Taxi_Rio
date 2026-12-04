import { rotas } from "@main/router/AppRouter";
import { ValidarTipoUsuario } from "@shared/domains/validarTipoUsuario";
import type { TipoUsuarioInterface } from "@shared/interfaces/usuarios";
import { useNavigate } from "react-router-dom";

export async function redirecionamentoPorTipoUsuario(
  tipoUsuario: TipoUsuarioInterface,
): Promise<void> {
  if (!ValidarTipoUsuario(tipoUsuario))
    throw new Error("O tipo de usuário informação não está correto!");

  const navigate = useNavigate();

  let navegacao: string = "";

  if (tipoUsuario === "MOTORISTA") navegacao = rotas.motorista;
  else if (tipoUsuario === "PASSAGEIRO") navegacao = rotas.passageiro;

  await navigate(navegacao);
}
