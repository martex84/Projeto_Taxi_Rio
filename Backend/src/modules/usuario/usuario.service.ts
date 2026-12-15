import { Injectable } from '@nestjs/common';
import { UsuarioPort } from './ports/usuario.port.js';
import {
  LoginUsuario,
  RetornoLoginInterface,
} from '@usuario/dto/login-usuario.dto.js';
import { CadastroUsuario } from '@usuario/dto/cadastro-usuario.dto.js';
import { DadosUsuario } from '@usuario/dto/dados-usuario.dto.js';

@Injectable()
export class UsuarioService {
  constructor(private readonly usuarioPort: UsuarioPort) {}

  async login(login: LoginUsuario): Promise<RetornoLoginInterface> {
    return await this.usuarioPort.login(login);
  }

  async atualizacaoToken(
    authorization: string,
  ): Promise<RetornoLoginInterface> {
    return await this.usuarioPort.atualizacaoToken(authorization);
  }

  async cadastrarUsuario(
    cadastrarUsuario: CadastroUsuario,
  ): Promise<RetornoLoginInterface> {
    return await this.usuarioPort.cadastrarUsuario(cadastrarUsuario);
  }

  async captarDadosUsuario(email: string): Promise<DadosUsuario> {
    return await this.usuarioPort.dadosUsuario(email);
  }

  async buscarListaUsuarios(ids: string[]): Promise<DadosUsuario[]> {
    return await this.usuarioPort.buscarListaUsuarios(ids);
  }

  async buscarDadosUsuarioByToken(token: string): Promise<DadosUsuario> {
    return await this.usuarioPort.buscarDadosUsuarioByToken(token);
  }
}
