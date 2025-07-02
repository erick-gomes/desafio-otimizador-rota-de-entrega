import {
	Body,
	Controller,
	Get,
	Param,
	ParseArrayPipe,
	Post,
	UsePipes,
	ValidationPipe
} from '@nestjs/common'
import { PontoService } from './pontos.service'
import { CreatePontoDto } from './dtos/create-ponto.dto'
import { ArrayMinSizePipe } from './pipes/array-min-size.pipe'
import { LerPontoDto } from './dtos/get-ponto.dto'

@Controller('pontos')
export class PontosController {
	constructor(private pontoService: PontoService) {}

	@UsePipes(new ValidationPipe())
	@Get(':id')
	async lerPonto(@Param() params: LerPontoDto) {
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
