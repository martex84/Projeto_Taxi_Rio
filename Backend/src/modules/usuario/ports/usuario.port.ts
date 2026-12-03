import {
  LoginUsuario,
  RetornoLoginInterface,
} from '@usuario/dto/login-usuario.dto.js';
import { CadastroUsuario } from '@usuario/dto/cadastro-usuario.dto.js';
import { DadosUsuario } from '@usuario/dto/dados-usuario.dto.js';

export abstract class UsuarioPort {
  abstract login(LoginUsuario: LoginUsuario): Promise<RetornoLoginInterface>;
  abstract cadastrarUsuario(
    cadastroUsuario: CadastroUsuario,
  ): Promise<RetornoLoginInterface>;
  abstract dadosUsuario(email: string): Promise<DadosUsuario>;
  abstract buscarListaUsuarios(ids: string[]): Promise<DadosUsuario[]>;
}
