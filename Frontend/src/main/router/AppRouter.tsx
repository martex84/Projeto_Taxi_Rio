import { Route, Routes } from "react-router-dom";
import { Login } from "@login/ui/Login";
import { Passageiro } from "@passageiro/ui/Passageiro";
import { Motorista } from "@motorista/ui/Motorista";

export const rotas = {
  passageiro: "/passageiro",
  motorista: "/motorista",
};

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path={rotas.passageiro} element={<Passageiro />} />
      <Route path={rotas.motorista} element={<Motorista />} />
      <Route path="*" />
    </Routes>
  );
}
