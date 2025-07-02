import {
	Body,
	Controller,
	Get,
	NotFoundException,
	Param,
	ParseArrayPipe,
	Post,
	UsePipes
} from '@nestjs/common'
import { PontoNotFoundError } from 'src/errors/ponto-notfound.error'
import { PontoService } from './pontos.service'
import { CreatePontoDto } from './dtos/create-ponto.dto'
import { ArrayMinSizePipe } from './pipes/array-min-size.pipe'
import { LerPontoDto } from './dtos/get-ponto.dto'

@Controller('pontos')
export class PontosController {
	constructor(private pontoService: PontoService) {}
	@Get(':id')
	async lerPonto(@Param() params: LerPontoDto) {
		try {
			const { id } = params
			const response = await this.pontoService.lerPonto({
				id
			})
			return {
				ponto: {
					id: response.id,
					x: response.x,
					y: response.y
				}
			}
		} catch (error) {
			if (error instanceof PontoNotFoundError) {
				throw new NotFoundException(error.message)
			}
		}
	}
	@UsePipes(
		new ArrayMinSizePipe(1),
		new ParseArrayPipe({
			whitelist: true,
			forbidNonWhitelisted: true,
			items: CreatePontoDto
		})
	)
	@Post()
	async salvarPontos(@Body() body: CreatePontoDto[]) {
		const { id, ids } = await this.pontoService.salvarPontos({
			pontos: body
		})
		return {
			message: 'Pontos cadastrados com sucesso.',
			id,
			ids
		}
	}
}
