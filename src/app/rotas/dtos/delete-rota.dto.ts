import { IsDefined, IsMongoId, IsString } from 'class-validator'

export class DeleteRotaDto {
	@IsMongoId()
	@IsString()
	@IsDefined()
	id: string
}
