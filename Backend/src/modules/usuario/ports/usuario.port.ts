import { LoginUsuario } from '../dto/login-usuario.dto.js';
import { CadastroUsuario } from '../dto/cadastro-usuario.dto.js';
import { DadosUsuario } from '@usuario/dto/dados-usuario.dto.js';

export abstract class UsuarioPort {
  abstract login(LoginUsuario: LoginUsuario): Promise<string>;
  abstract cadastrarUsuario(cadastroUsuario: CadastroUsuario): Promise<string>;
  abstract dadosUsuario(email: string): Promise<DadosUsuario>;
  abstract buscarListaUsuarios(ids: string[]): Promise<DadosUsuario[]>;
}
