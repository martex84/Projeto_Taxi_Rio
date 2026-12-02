import { IsIn, IsNotEmpty, IsString } from 'class-validator';

export const TIPOS_STATUS = [] as const;

export type TiposStatusCorrida = (typeof TIPOS_STATUS)[number];

export interface CorridasInterface {
  motorista: string;
  usuario: string;
  status: TiposStatusCorrida;
  inicio: string;
  destino: string;
}

export class Corridas implements CorridasInterface {
  @IsNotEmpty()
  @IsString()
  destino: string;

  @IsNotEmpty()
  @IsString()
  inicio: string;

  @IsNotEmpty()
  @IsString()
  motorista: string;

  @IsNotEmpty()
  @IsIn(TIPOS_STATUS)
  status: TiposStatusCorrida;

  @IsNotEmpty()
  @IsString()
  usuario: string;
}
