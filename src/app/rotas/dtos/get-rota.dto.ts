import { IsDefined, IsMongoId, IsString } from 'class-validator'

export class EncontrarRotaDto {
	@IsMongoId()
	@IsString()
	@IsDefined()
	pontosId: string
}
