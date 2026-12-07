import { Route, Routes } from "react-router-dom";
import { Login } from "@login/ui/Login";
import { Passageiro } from "@passageiro/ui/Passageiro";
import { Motorista } from "@motorista/ui/Motorista";
import { Cadastro } from "@login/ui/Cadastro";

export const rotas = {
  passageiro: "/passageiro",
  motorista: "/motorista",
  cadastro: "/cadastro",
};

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path={rotas.passageiro} element={<Passageiro />} />
      <Route path={rotas.motorista} element={<Motorista />} />
      <Route path={rotas.cadastro} element={<Cadastro />} />
      <Route path="*" />
    </Routes>
  );
}
