import { CorridasModel } from '@corridas/entities/corridas.model.js';
import { CorridasPort } from '@corridas/ports/corridas.port.js';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { DadosUsuario } from '@usuario/dto/dados-usuario.dto.js';
import { WhereOptions } from 'sequelize';
import { Corridas } from '@corridas/dto/Corridas.dto.js';
import { tratamentoDataValue } from '@shared/domains/tratamentoDataValue.js';

//TODO: Fazer com que seja validado o tipo de usuário e com isso mudar o objeto que irá ser utilizado no where

@Injectable()
export class CorridasMysqlAdapter implements CorridasPort {
  constructor(
    @InjectModel(CorridasModel)
    private readonly corridasModel: typeof CorridasModel,
  ) {}

  async consultarCorridas(usuarioPesquisa: DadosUsuario): Promise<Corridas[]> {
    let objetoPesquisa: WhereOptions<CorridasModel>;

    const { tipo, id } = usuarioPesquisa;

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

  async cadastrarCorrida() {
    await this.corridasModel.create({
      createdAt: new Date(),
      motorista: '',
      usuario: '',
      status: '',
      inicio: '',
      destino: '',
    });
    console.log('Cadastrando corridas');
  }
}
