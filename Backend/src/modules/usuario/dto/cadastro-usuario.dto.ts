import { LoginUsuario } from '@usuario/dto/login-usuario.dto.js';
import { IsIn, IsNotEmpty, IsString } from 'class-validator';

export const TIPOS_USUARIO = ['PASSAGEIRO', 'MOTORISTA'] as const;

export type TipoUsuarioType = (typeof TIPOS_USUARIO)[number];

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
