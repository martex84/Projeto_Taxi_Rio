import { LoginUsuario } from '@usuario/dto/login-usuario.dto.js';
import { IsIn, IsNotEmpty, IsString } from 'class-validator';
import {
  TIPOS_USUARIO,
  type TipoUsuarioType,
} from '@usuario/entities/tipoUsuario.js';

export interface CadastroUsuarioInterface {
  nome: string;
  tipo: TipoUsuarioType;
}

export class CadastroUsuario
  extends LoginUsuario
  implements CadastroUsuarioInterface
{
  @IsNotEmpty()
  @IsString()
  nome: string;

  @IsNotEmpty()
  @IsIn(TIPOS_USUARIO)
  tipo: TipoUsuarioType;
}
