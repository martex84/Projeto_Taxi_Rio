import { EnderecoInterface } from '@corridas/domain/endereco.interface.js';
import { Corridas } from '@corridas/dto/Corridas.dto.js';
import { DadosUsuario } from '@usuario/dto/dados-usuario.dto.js';

export abstract class CorridasPort {
  abstract consultarCorridas(dadosUsuario: DadosUsuario): Promise<Corridas[]>;

  abstract cadastrarCorrida(
    dadosUsuario: DadosUsuario,
    endereco: EnderecoInterface,
  ): Promise<void>;
}
