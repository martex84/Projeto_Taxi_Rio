export interface DadosErroInterface {
  message: string;
  name?: string;
  status?: string;
  code?: string;
}

export class Erros extends Error {
  constructor(readonly dadosErro: DadosErroInterface) {
    super();
  }
}
