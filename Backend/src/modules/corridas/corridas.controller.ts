import { CorridasService } from '@corridas/corridas.service.js';
import { type EnderecoInterface } from '@corridas/domain/endereco.interface.js';
import { Corridas } from '@corridas/dto/Corridas.dto.js';
import { Body, Controller, Get, Headers, Post } from '@nestjs/common';

@Controller('corrida')
export class CorridasController {
  constructor(private readonly corridasService: CorridasService) {}

  @Post('cadastro')
  async cadastrarCorrida(
    @Headers('authorization') authorization: string,
    @Body() enderecos: EnderecoInterface,
  ) {
    console.log(enderecos);

    await this.corridasService.cadastrarCorrida(authorization, enderecos);
  }

  @Get('consulta')
  async consultarCorridas(
    @Headers('authorization') authorization: string,
  ): Promise<Corridas[]> {
    return await this.corridasService.consultarCorridas(authorization);
  }
}
