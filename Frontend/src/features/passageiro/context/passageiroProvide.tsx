import { Provide } from "@passageiro/context/passageiroContext";
import type { ReactNode } from "react";

export function PassageiroProvide({
  children,
}: Readonly<{ children: ReactNode }>) {
  return <Provide>{children}</Provide>;
}
