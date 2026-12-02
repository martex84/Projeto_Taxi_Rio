import { Corridas } from '@corridas/dto/Corridas.dto.js';
import { CorridasPort } from '@corridas/ports/corridas.port.js';
import { AuthService } from '@modules/auth/auth.service.js';
import { Injectable } from '@nestjs/common';
import { DadosUsuario } from '@usuario/dto/dados-usuario.dto.js';
import { UsuarioService } from '@usuario/usuario.service.js';
import { validarTipoUsuario } from '@usuario/domain/validarTipoUsuario.js';

@Injectable()
export class CorridasService {
  constructor(
    private readonly corridasPort: CorridasPort,
    private readonly usuarioService: UsuarioService,
    private readonly authService: AuthService,
  ) {}

  async consultarCorridas(token: string): Promise<Corridas[]> {
    const dadosToken = this.authService.captarDadosToken(token);

    const dadosUsuario = await this.usuarioService.captarDadosUsuario(
      dadosToken.email,
    );

    validarTipoUsuario(dadosUsuario);

    let dadosCorridas = await this.corridasPort.consultarCorridas(dadosUsuario);

    const idUsuarioMotorista: string[] = [];

    dadosCorridas.forEach((corrida) => {
      let id: string = '';

      if (dadosUsuario.tipo === 'MOTORISTA') id = corrida.usuario;
      else if (dadosUsuario.tipo === 'PASSAGEIRO') id = corrida.motorista;

      idUsuarioMotorista.push(id);
    });

    const dadosUsuariosCorrida: DadosUsuario[] =
      await this.usuarioService.buscarListaUsuarios(idUsuarioMotorista);

    return dadosCorridas.map((corrida) => {
      if (dadosUsuario.tipo === 'MOTORISTA') {
        corrida.motorista = dadosUsuario.nome;

        corrida.usuario =
          dadosUsuariosCorrida.find(
            (usuario) => usuario.id.toString() === corrida.usuario.toString(),
          )?.nome || '';
      }
      if (dadosUsuario.tipo === 'PASSAGEIRO') {
        corrida.usuario = dadosUsuario.nome;

        corrida.motorista =
          dadosUsuariosCorrida.find(
            (usuario) => usuario.id.toString() === corrida.motorista.toString(),
          )?.nome || '';
      }

      return corrida;
    });
  }

  async cadastrarCorrida() {
    await this.corridasPort.cadastrarCorrida();
  }
}
