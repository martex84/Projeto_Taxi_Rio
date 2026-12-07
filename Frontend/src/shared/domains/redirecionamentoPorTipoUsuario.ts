import { rotas } from "@main/router/AppRouter";
import { ValidarTipoUsuario } from "@shared/domains/validarTipoUsuario";
import type { TipoUsuarioInterface } from "@shared/domains/TipoUsuario.interface";
import { type NavigateFunction } from "react-router-dom";

export async function redirecionamentoPorTipoUsuario(
  tipoUsuario: TipoUsuarioInterface,
  navigate: NavigateFunction,
): Promise<void> {
  if (!ValidarTipoUsuario(tipoUsuario))
    throw new Error("O tipo de usuário informação não está correto!");

  let navegacao: string = "";

  if (tipoUsuario === "MOTORISTA") navegacao = rotas.motorista;
  else if (tipoUsuario === "PASSAGEIRO") navegacao = rotas.passageiro;

  await navigate(navegacao);
}
