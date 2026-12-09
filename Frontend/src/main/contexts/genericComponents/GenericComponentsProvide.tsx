import type { ReactNode } from "react";
import { Provide } from "./GenericComponentsContext";

export function GenericComponentsProvide({
  children,
}: Readonly<{ children: ReactNode }>) {
  return <Provide>{children}</Provide>;
}
