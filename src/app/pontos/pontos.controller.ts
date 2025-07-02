import {
	Body,
	Controller,
	Get,
	Param,
	ParseArrayPipe,
	// Patch,
	Post,
	UsePipes,
	ValidationPipe
} from '@nestjs/common'
import { PontoService } from './pontos.service'
import { CreatePontoDto } from './dtos/create-ponto.dto'
import { ArrayMinSizePipe } from './pipes/array-min-size.pipe'
import { LerPontosDto } from './dtos/get-pontos.dto'

@Controller('pontos')
export class PontosController {
	constructor(private pontoService: PontoService) {}

	@UsePipes(new ValidationPipe())
	@Get(':id')
	async lerPontos(@Param() params: LerPontosDto) {
		const { id } = params
		const conjuntoDePontos = await this.pontoService.lerPontos({
			id
		})
		return {
			pontos: {
				id: conjuntoDePontos.id,
				pontos: conjuntoDePontos.pontos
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

	/* @Patch()
	async atualizarPontos(
		@Param(new ValidationPipe()) id: string,
		@Body(
			new ParseArrayPipe({
				whitelist: true,
				forbidNonWhitelisted: true
			})
		)
		body: any
	) {} */
}
