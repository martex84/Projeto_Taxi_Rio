import { CorridasModel } from '@corridas/entities/corridas.model.js';
import { CorridasPort } from '@corridas/ports/corridas.port.js';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { DadosUsuario } from '@usuario/dto/dados-usuario.dto.js';
import { WhereOptions } from 'sequelize';
import { Corridas } from '@corridas/dto/Corridas.dto.js';
import { tratamentoDataValue } from '@shared/domains/tratamentoDataValue.js';
import { Status } from '@corridas/domain/status.interface.js';
import { EnderecoInterface } from '@corridas/domain/endereco.interface.js';

@Injectable()
export class CorridasMysqlAdapter implements CorridasPort {
  constructor(
    @InjectModel(CorridasModel)
    private readonly corridasModel: typeof CorridasModel,
  ) {}

  async consultarCorridas(dadosUsuario: DadosUsuario): Promise<Corridas[]> {
    let objetoPesquisa: WhereOptions<CorridasModel>;

    const { tipo, id } = dadosUsuario;

    if (tipo == 'MOTORISTA') objetoPesquisa = { motorista: id };
    else if (tipo == 'PASSAGEIRO') objetoPesquisa = { usuario: id };
    else
      throw new Error(
        'Foi identificado um tipo de usuário diferente do cadastrado!',
      );

    console.log('Buscando corridas');

    return await this.corridasModel
      .findAll({
        attributes: ['usuario', 'motorista', 'status', 'inicio', 'destino'],
        where: objetoPesquisa,
      })
      .then((dados) => {
        let retorno: Corridas[] = [];

        if (!dados?.length)
          throw new Error('Não foi encontrado nenhuma corrida!');

        dados.forEach((dado) =>
          retorno.push(
            tratamentoDataValue(
              dado,
              'Falha ao tentar tratar os dados da corrida',
            ),
          ),
        );

        return retorno;
      })
      .catch((error) => {
        throw new Error(error);
      });
  }

  async cadastrarCorrida(
    dadosUsuario: DadosUsuario,
    endereco: EnderecoInterface,
  ) {
    const status: Status = 'EM_ANDAMENTO';

    await this.corridasModel.create({
      createdAt: new Date(),
      motorista: '',
      usuario: dadosUsuario.id,
      status: status,
      inicio: endereco.inicio,
      destino: endereco.destino,
    });

    console.log('Cadastrando corridas');
  }
}
