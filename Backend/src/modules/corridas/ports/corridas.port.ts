import { Corridas } from '@corridas/dto/Corridas.dto.js';
import { DadosUsuario } from '@usuario/dto/dados-usuario.dto.js';

export abstract class CorridasPort {
  abstract consultarCorridas(
    usuarioPesquisa: DadosUsuario,
  ): Promise<Corridas[]>;

  abstract cadastrarCorrida(): Promise<void>;
}
