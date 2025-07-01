import { IsDefined, IsNumber } from 'class-validator'

export class CreatePontoDto {
	@IsDefined()
	@IsNumber()
	x: number

	@IsDefined()
	@IsNumber()
	y: number
}
