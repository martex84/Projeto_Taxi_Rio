import {
  createContext,
  useMemo,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

export type TipoVisualizacao = "MOSTRAR" | "ESCONDER";

export interface GenericComponentsInterface {
  modal: {
    visualizacao: TipoVisualizacao;
    salvarVisualizacao: (visualizacao: TipoVisualizacao) => void;
    captarEstiloVisualizacao: () => CSSProperties;
  };
}

export const Context = createContext<GenericComponentsInterface>(
  {} as GenericComponentsInterface,
);

export function Provide({ children }: Readonly<{ children: ReactNode }>) {
  const [visualizacaoModal, setVisualizacaoModal] =
    useState<TipoVisualizacao>("ESCONDER");

  function salvarVisualizacao(visualizacao: TipoVisualizacao) {
    setVisualizacaoModal(visualizacao);
  }

  function captarEstiloVisualizacao(): CSSProperties {
    return { display: visualizacaoModal === "MOSTRAR" ? "flex" : "none" };
  }

  const memo: GenericComponentsInterface = useMemo(
    () => ({
      modal: {
        visualizacao: visualizacaoModal,
        salvarVisualizacao,
        captarEstiloVisualizacao,
      },
    }),
    [visualizacaoModal],
  );

  return <Context.Provider value={memo}>{children}</Context.Provider>;
}
