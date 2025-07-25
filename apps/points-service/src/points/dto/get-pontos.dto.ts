import { IsDefined, IsMongoId, IsString } from 'class-validator';

export class LerPontosDto {
  @IsMongoId()
  @IsString()
  @IsDefined()
  id: string;
}