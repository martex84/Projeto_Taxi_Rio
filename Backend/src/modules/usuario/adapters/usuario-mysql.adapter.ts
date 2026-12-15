import { Injectable } from '@nestjs/common';
import { UsuarioPort } from '@usuario/ports/usuario.port.js';
import {
  LoginUsuario,
  type RetornoLoginInterface,
} from '@usuario/dto/login-usuario.dto.js';
import { CadastroUsuario } from '@usuario/dto/cadastro-usuario.dto.js';
import { InjectModel } from '@nestjs/sequelize';
import { UsuarioModel } from '@usuario/entities/usuario.model.js';
import { AuthService } from '@modules/auth/auth.service.js';
import { DadosUsuario } from '@usuario/dto/dados-usuario.dto.js';
import { tratamentoDataValue } from '@shared/domains/tratamentoDataValue.js';
import { validarTipoUsuario } from '@usuario/domain/validarTipoUsuario.js';
import { Op } from 'sequelize';

@Injectable()
export class UsuarioMysqlAdapter implements UsuarioPort {
  constructor(
    @InjectModel(UsuarioModel)
    private readonly userModel: typeof UsuarioModel,
    private readonly authService: AuthService,
  ) {}

  async buscarDadosUsuarioByToken(token: string): Promise<DadosUsuario> {
    try {
      const dadosToken = this.authService.captarDadosToken(token);

      const dadosUsuario = await this.dadosUsuario(dadosToken.email);

      validarTipoUsuario(dadosUsuario);

      return dadosUsuario;
    } catch (_erro) {
      console.error(_erro);

      throw new Error('Falha ao tentar captar os dados do usuário');
    }
  }

  async cadastrarUsuario(
    cadastroUsuario: CadastroUsuario,
  ): Promise<RetornoLoginInterface> {
    const { email, nome, senha, tipo } = cadastroUsuario;

    const buscarEmail: boolean = Boolean(
      await this.userModel.findOne({ where: { email: cadastroUsuario.email } }),
    );

    if (buscarEmail)
      throw new Error('O e-mail atual já foi cadastrado no sistema!');

    return await this.userModel
      .create({
        createdAt: new Date(),
        email,
        nome,
        senha,
        tipo,
      })
      .then(async (dados) => {
        const dadosUsuario = tratamentoDataValue(
          dados,
          'Falha ao cadastrar o usuário!',
        ) as CadastroUsuario;

        const retorno: RetornoLoginInterface = {
          nome: dadosUsuario.nome,
          tipo: dadosUsuario.tipo,
          token: await this.authService.gerarToken(dadosUsuario.email),
        };

        return retorno;
      })
      .catch((error_) => {
        throw new Error(error_);
      });
  }

  async login(loginUsuario: LoginUsuario): Promise<RetornoLoginInterface> {
    console.log('Realizando Login');

    return await this.userModel
      .findOne({
        where: { email: loginUsuario.email },
      })
      .then(async (dados) => {
        const usuario = tratamentoDataValue(
          dados,
          'Usuário não encontrado!',
        ) as CadastroUsuario;

        const token = await this.authService.gerarToken(usuario.email);

        return {
          token,
          nome: usuario.nome,
          tipo: usuario.tipo,
        };
      })
      .catch((error_) => {
        throw new Error(error_);
      });
  }

  async atualizacaoToken(tokenAntigo: string): Promise<RetornoLoginInterface> {
    console.log('Realizando Login');

    const dadosUsuario = await this.buscarDadosUsuarioByToken(tokenAntigo);

    const token = await this.authService.gerarToken(dadosUsuario.email);

    return {
      token,
      nome: dadosUsuario.nome,
      tipo: dadosUsuario.tipo,
    };
  }

  async dadosUsuario(email: string): Promise<DadosUsuario> {
    try {
      console.log('Buscando dados do usuário!');

      return await this.userModel
        .findAll({ where: { email } })
        .then((dados) => {
          if (!dados) throw new Error('Não foi encontrado dados do usuário!');
          if (dados.length > 1)
            throw new Error(
              'Foi encontrado mais de um usuário com o mesmo login',
            );

          const dadosUsuario: DadosUsuario = tratamentoDataValue(
            dados[0],
            'Falha ao tratar os dados do usuário captados',
          );

          return dadosUsuario;
        })
        .catch((error_) => {
          throw new Error(error_);
        });
    } catch (error) {
      console.error('CAPTURA_DADOS_USUARIO', error);

      throw new Error('Falha na captura dos dados do usuário!');
    }
  }

  async buscarListaUsuarios(ids: string[]): Promise<DadosUsuario[]> {
    return await this.userModel
      .findAll({
        where: {
          id: { [Op.in]: ids },
        },
      })
      .then((dados) => {
        return dados.map((usuario) => {
          return tratamentoDataValue(
            usuario,
            'Falha ao tratar os dados do usuário!',
          );
        });
      })
      .catch((error_) => {
        throw new Error(error_);
      });
  }
}
