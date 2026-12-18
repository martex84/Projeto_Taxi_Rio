import type { ReactNode } from "react";
import { CorridasProvide } from "@corridas/context/corridasProvide";
import { PassageiroProvide } from "@passageiro/context/passageiroProvide";
import { Passageiro } from "@passageiro/ui/Passageiro";

export function PassageiroProviders() {
  return (
    <PassageiroProvide>
      <CorridasProvide>
        <Passageiro />
      </CorridasProvide>
    </PassageiroProvide>
  );
}
