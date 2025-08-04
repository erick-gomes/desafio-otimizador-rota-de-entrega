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
	@UsePipes(new ValidationPipe({ transform: true, whitelist: true }))
	@MessagePattern({ cmd: 'ler-pontos' })
	async lerPontos(params: LerPontosDto): Promise<LerPontosResponse> {
		return this.pontoService.lerPontos({ id: params.id })
	}

	@UsePipes(new ValidationPipe({ transform: true, whitelist: true }))
	@MessagePattern({ cmd: 'salvar-pontos' })
	async salvarPontos(payload: {
		pontos: CreatePontoDto[]
	}): Promise<SalvarPontosResponse> {
		new ArrayMinSizePipe(1).transform(payload.pontos)
		return this.pontoService.salvarPontos(payload)
	}

	@UsePipes(new ValidationPipe({ transform: true, whitelist: true }))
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
