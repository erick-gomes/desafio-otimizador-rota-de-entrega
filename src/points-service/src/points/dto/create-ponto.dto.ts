import { IsDefined, IsNumber } from 'class-validator';

export class CreatePontoDto {
  @IsNumber()
  @IsDefined()
  x: number;

  @IsNumber()
  @IsDefined()
  y: number;
}