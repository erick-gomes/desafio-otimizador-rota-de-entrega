import { IsNotEmpty, IsString, IsNumber, IsDefined } from 'class-validator';

export class PatchPontoDto {
  @IsString()
  @IsNotEmpty()
  id: string;

  @IsNumber()
  @IsDefined()
  x: number;

  @IsNumber()
  @IsDefined()
  y: number;
}


export class PatchPontosParamsDto {
  @IsString()
  @IsNotEmpty()
  id: string;
}

