import { Corridas } from '@corridas/dto/Corridas.dto.js';
import { CorridasPort } from '@corridas/ports/corridas.port.js';
import { AuthService } from '@modules/auth/auth.service.js';
import { Injectable } from '@nestjs/common';
import { DadosUsuario } from '@usuario/dto/dados-usuario.dto.js';
import { UsuarioService } from '@usuario/usuario.service.js';
import { validarTipoUsuario } from '@usuario/domain/validarTipoUsuario.js';
import { EnderecoInterface } from '@corridas/domain/endereco.interface.js';

@Injectable()
export class CorridasService {
  constructor(
    private readonly corridasPort: CorridasPort,
    private readonly usuarioService: UsuarioService,
    private readonly authService: AuthService,
  ) {}

  private async buscarDadosUsuario(token: string): Promise<DadosUsuario> {
    try {
      const dadosToken = this.authService.captarDadosToken(token);

      const dadosUsuario = await this.usuarioService.captarDadosUsuario(
        dadosToken.email,
      );

      validarTipoUsuario(dadosUsuario);

      return dadosUsuario;
    } catch (_erro) {
      console.error(_erro);

      throw new Error('Falha ao tentar captar os dados do usuário');
    }
  }

  async consultarCorridas(token: string): Promise<Corridas[]> {
    let dadosUsuario = await this.buscarDadosUsuario(token);

    let dadosCorridas = await this.corridasPort.consultarCorridas(dadosUsuario);

    const idUsuarioMotorista: string[] = [];

    dadosCorridas.forEach((corrida) => {
      let id: string = '';

      if (dadosUsuario.tipo === 'MOTORISTA') id = corrida.usuario;
      else if (dadosUsuario.tipo === 'PASSAGEIRO') id = corrida.motorista;

      if (id) idUsuarioMotorista.push(id);
    });

    let dadosUsuariosCorrida: DadosUsuario[] = [];

    if (idUsuarioMotorista.length)
      await this.usuarioService.buscarListaUsuarios(idUsuarioMotorista);

    return dadosCorridas.map((corrida) => {
      if (dadosUsuario.tipo === 'MOTORISTA') {
        corrida.motorista = dadosUsuario.nome;

        if (dadosUsuariosCorrida) {
          corrida.usuario =
            dadosUsuariosCorrida.find(
              (usuario) => usuario.id.toString() === corrida.usuario.toString(),
            )?.nome || '';
        }
      }
      if (dadosUsuario.tipo === 'PASSAGEIRO') {
        corrida.usuario = dadosUsuario.nome;

        if (dadosCorridas) {
          corrida.motorista =
            dadosUsuariosCorrida.find(
              (usuario) =>
                usuario.id.toString() === corrida.motorista.toString(),
            )?.nome || '';
        }
      }

      return corrida;
    });
  }

  async cadastrarCorrida(token: string, endereco: EnderecoInterface) {
    const dadosUsuario = await this.buscarDadosUsuario(token);

    await this.corridasPort.cadastrarCorrida(dadosUsuario, endereco);
  }
}
