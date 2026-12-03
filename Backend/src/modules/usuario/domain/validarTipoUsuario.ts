import { DadosUsuario } from '@usuario/dto/dados-usuario.dto.js';
import { TIPOS_USUARIO } from '@usuario/entities/tipoUsuario.js';

export function validarTipoUsuario(dadosUsuario: DadosUsuario): void {
  const validacao = TIPOS_USUARIO.includes(dadosUsuario.tipo);

  if (!validacao)
    throw new Error('Foi identificado um tipo incorreto para o usuário!');
}
