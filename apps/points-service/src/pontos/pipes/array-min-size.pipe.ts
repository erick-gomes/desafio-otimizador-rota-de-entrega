import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common'

@Injectable()
export class ArrayMinSizePipe implements PipeTransform {
	constructor(private readonly min: number) {}

	transform(value: unknown): unknown[] | never {
		if (!Array.isArray(value)) {
			throw new BadRequestException('O corpo da requisição deve ser um array.')
		}
		if (value.length < this.min) {
			throw new BadRequestException(
				`O array deve conter pelo menos ${this.min} elemento(s).`
			)
		}
		return value
	}
}
