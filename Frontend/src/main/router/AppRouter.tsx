import { Route, Routes } from "react-router-dom";
import { Login } from "@login/ui/Login";
import { Passageiro } from "@passageiro/ui/Passageiro";
import { Motorista } from "@motorista/ui/Motorista";
import { Cadastro } from "@login/ui/Cadastro";
import { PassageiroProvide } from "@passageiro/context/passageiroProvide";
import { PassageiroProviders } from "@passageiro/ui/PassageiroProvides";

export const rotas = {
  passageiro: "/passageiro",
  motorista: "/motorista",
  cadastro: "/cadastro",
};

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path={rotas.passageiro} element={<PassageiroProviders />} />
      <Route path={rotas.motorista} element={<Motorista />} />
      <Route path={rotas.cadastro} element={<Cadastro />} />
      <Route path="*" />
    </Routes>
  );
}
