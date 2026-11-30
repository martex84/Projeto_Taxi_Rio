import { LoginUsuario } from '@usuario/dto/login-usuario.dto.js';
import { IsNotEmpty, IsString } from 'class-validator';

export interface CadastroUsuarioInterface {
  id: string;
  tipo: 'USUARIO' | 'MOTORISTA';
}

export class CadastroUsuario extends LoginUsuario implements CadastroUsuario {
  @IsNotEmpty()
  @IsString()
  nome: string;

  @IsNotEmpty()
  @IsString()
  tipo: string;
}
