import { Controller, UsePipes, ValidationPipe } from '@nestjs/common'
import { PontoService } from './pontos.service'
import { CreatePontoDto } from './dtos/create-ponto.dto'
import { ArrayMinSizePipe } from './pipes/array-min-size.pipe'
import { LerPontosDto } from './dtos/get-pontos.dto'
import { PatchPontoDto, PatchPontosParamsDto } from './dtos/patch-pontos.dto'
import { MessagePattern } from '@nestjs/microservices'

@Controller()
export class PontosController {
	constructor(private pontoService: PontoService) {}

	@UsePipes(new ValidationPipe())
	@MessagePattern({ cmd: 'ler-pontos' })
	async lerPontos(params: LerPontosDto) {
		const { id } = params
		const conjuntoDePontos = await this.pontoService.lerPontos({ id })
		return {
			id: conjuntoDePontos.id,
			pontos: conjuntoDePontos.pontos.map((ponto) => ({
				id: ponto.id.toString(),
				x: ponto.x,
				y: ponto.y
			}))
		}
	}

	@UsePipes(new ValidationPipe(), new ArrayMinSizePipe(1))
	@MessagePattern({ cmd: 'salvar-pontos' })
	async salvarPontos(body: CreatePontoDto[]) {
		const { id, ids } = await this.pontoService.salvarPontos({ pontos: body })
		return {
			message: 'Pontos cadastrados com sucesso.',
			id,
			ids
		}
	}

	@UsePipes(new ValidationPipe())
	@MessagePattern({ cmd: 'atualizar-pontos' })
	async atualizarPontos(payload: {
		params: PatchPontosParamsDto
		body: PatchPontoDto[]
	}) {
		const { params, body } = payload
		// Aplica o ArrayMinSizePipe manualmente
		new ArrayMinSizePipe(1).transform(body)
		const { id } = params
		const resultado = await this.pontoService.atualizarPontos({
			id,
			pontos: body
		})
		return {
			id: resultado.id,
			pontos: resultado.pontos.map((ponto) => ({
				id: ponto.id.toString(),
				x: ponto.x,
				y: ponto.y,
				...(resultado.message ? { message: resultado.message } : {})
			}))
		}
	}
}
