import { Controller, UsePipes, ValidationPipe } from '@nestjs/common'
import { PontoService } from './pontos.service'
import { CreatePontoDto } from '@app/common/dtos/points-service/create-ponto.dto'
import { ArrayMinSizePipe } from './pipes/array-min-size.pipe'
import { LerPontosDto } from '@app/common/dtos/points-service/get-pontos.dto'
import {
	PatchPontoDto,
	PatchPontosParamsDto
} from '@app/common/dtos/points-service/patch-pontos.dto'
import { MessagePattern } from '@nestjs/microservices'
import {
	LerPontosResponse,
	SalvarPontosResponse,
	AtualizarPontosResponse
} from '@app/common/contracts/points.contract'

@Controller()
export class PontosController {
	constructor(private pontoService: PontoService) {}

	@UsePipes(new ValidationPipe())
	@MessagePattern({ cmd: 'ler-pontos' })
	async lerPontos(params: LerPontosDto): Promise<LerPontosResponse> {
		return this.pontoService.lerPontos({ id: params.id })
	}

	@UsePipes(new ValidationPipe(), new ArrayMinSizePipe(1))
	@MessagePattern({ cmd: 'salvar-pontos' })
	async salvarPontos(body: CreatePontoDto[]): Promise<SalvarPontosResponse> {
		return this.pontoService.salvarPontos({ pontos: body })
	}

	@UsePipes(new ValidationPipe())
	@MessagePattern({ cmd: 'atualizar-pontos' })
	async atualizarPontos(payload: {
		params: PatchPontosParamsDto
		body: PatchPontoDto[]
	}): Promise<AtualizarPontosResponse> {
		new ArrayMinSizePipe(1).transform(payload.body)
		return this.pontoService.atualizarPontos({
			id: payload.params.id,
			pontos: payload.body
		})
	}
}
