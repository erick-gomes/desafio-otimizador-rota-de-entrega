import { IsOptional, IsInt, Min, IsDateString } from 'class-validator'
import { Type } from 'class-transformer'

export class HistoricoRotasQueryDto {
	@IsOptional()
	@Type(() => Number)
	@IsInt()
	@Min(0)
	offset?: number

	@IsOptional()
	@Type(() => Number)
	@IsInt()
	@Min(1)
	limit?: number

	@IsOptional()
	@IsDateString()
	dataInicio?: string

	@IsOptional()
	@IsDateString()
	dataFim?: string
}
