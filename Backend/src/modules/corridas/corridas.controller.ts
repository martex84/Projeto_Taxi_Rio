import { CorridasService } from '@corridas/corridas.service.js';
import { Corridas } from '@corridas/dto/Corridas.dto.js';
import { Controller, Get, Headers, Post } from '@nestjs/common';

@Controller('corrida')
export class CorridasController {
  constructor(private readonly corridasService: CorridasService) {}

  @Post('cadastro')
  async cadastrarCorrida() {
    await this.corridasService.cadastrarCorrida();
  }

  @Get('consulta')
  async consultarCorridas(
    @Headers('authorization') authorization: string,
  ): Promise<Corridas[]> {
    return await this.corridasService.consultarCorridas(authorization);
  }
}
