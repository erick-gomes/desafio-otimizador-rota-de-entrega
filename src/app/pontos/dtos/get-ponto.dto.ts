import { IsDefined, IsMongoId, IsString } from 'class-validator'

export class LerPontoDto {
	@IsMongoId()
	@IsString()
	@IsDefined()
	id: string
}
