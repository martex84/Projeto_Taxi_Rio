import { CadastroUsuario } from '@usuario/dto/cadastro-usuario.dto.js';
import { IsNotEmpty, IsString } from 'class-validator';

interface DadosUsuarioInterface {
  id: string;
}

export class DadosUsuario
  extends CadastroUsuario
  implements DadosUsuarioInterface
{
  @IsNotEmpty()
  @IsString()
  id: string;
}
