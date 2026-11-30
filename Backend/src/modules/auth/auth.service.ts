import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import extracaoToken from './domain/extracaoToken.js';

export interface JwtPayload {
  email: string;
}

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async gerarToken(email: string): Promise<string> {
    const payload: JwtPayload = { email };

    const token = await this.jwtService.signAsync(payload);

    return token;
  }

  async validarToken(token: string): Promise<JwtPayload> {
    try {
      return await this.jwtService.verifyAsync<JwtPayload>(token);
    } catch (error) {
      console.error('VALIDACAO_TOKEN', error);
      throw new Error('Token inválido ou expirado!');
    }
  }

  captarDadosToken(authorization: string): JwtPayload {
    try {
      const token = extracaoToken(authorization);

      const decode = this.jwtService.decode<JwtPayload>(token);

      return {
        email: decode.email,
      };
    } catch (error) {
      console.error('CAPTACAO_DADOS_TOKEN', error);
      throw new Error('Token inválido ou expirado!');
    }
  }
}
