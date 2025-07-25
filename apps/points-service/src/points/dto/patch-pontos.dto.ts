import { IsNotEmpty, IsString } from 'class-validator';

export class PatchPontoDto {
  @IsString()
  @IsNotEmpty()
  id: string;

  @IsNotEmpty()
  x: number;

  @IsNotEmpty()
  y: number;
}

export class PatchPontosParamsDto {
  @IsString()
  @IsNotEmpty()
  id: string;
}