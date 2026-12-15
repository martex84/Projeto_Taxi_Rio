import { Body, Controller, Get, Headers, Post } from '@nestjs/common';
import { UsuarioService } from './usuario.service.js';
import { CadastroUsuario } from '@usuario/dto/cadastro-usuario.dto.js';
import {
  LoginUsuario,
  RetornoLoginInterface,
} from '@usuario/dto/login-usuario.dto.js';
import { Public } from '@modules/auth/public.decorator.js';

@Controller('usuario')
export class UsuarioController {
  constructor(private readonly usuarioService: UsuarioService) {}

  @Public()
  @Post('login')
  async loginUsuario(
    @Body() login: LoginUsuario,
  ): Promise<RetornoLoginInterface> {
    return await this.usuarioService.login(login);
  }

  @Public()
  @Get('login')
  async atualizacaoToken(
    @Headers('authorization') authorization: string,
  ): Promise<RetornoLoginInterface> {
    return await this.usuarioService.atualizacaoToken(authorization);
  }

  @Public()
  @Post('cadastro')
  async cadastroUsuario(
    @Body() cadastroUsuario: CadastroUsuario,
  ): Promise<RetornoLoginInterface | string> {
    try {
      return await this.usuarioService.cadastrarUsuario(cadastroUsuario);
    } catch (error) {
      const erroTratado = error as Error;

      console.error(erroTratado);

      return erroTratado.message;
    }
  }
}
