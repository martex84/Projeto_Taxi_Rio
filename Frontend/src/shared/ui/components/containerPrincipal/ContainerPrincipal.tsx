import type React from "react";
import { BsCarFront } from "react-icons/bs";

interface PropsInterface {
  children: React.ReactNode;
  tituloContainer: string;
  esconderIcone?: boolean;
}

export function ContainerPrincipal(props: Readonly<PropsInterface>) {
  return (
    <div className="container">
      <div className="card shadow-sm">
        <div className="card-body">
          <div className="d-flex row justify-content-center">
            {props.esconderIcone ?? (
              <div className="w-50 h-50 rounded-circle fundoAlerta iconeLogin">
                <BsCarFront size={"100%"} className="p-2" />
              </div>
            )}
            <h1 className="card-title h4 text-center">
              {props.tituloContainer}
            </h1>
          </div>
          {props.children}
        </div>
      </div>
    </div>
  );
}
