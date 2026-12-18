import { Provide } from "@corridas/context/corridasContext";
import type { ReactNode } from "react";

export function CorridasProvide({
  children,
}: Readonly<{ children: ReactNode }>) {
  return <Provide>{children}</Provide>;
}
