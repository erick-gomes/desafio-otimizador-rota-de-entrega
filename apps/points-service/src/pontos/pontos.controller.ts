import { Controller, UsePipes, ValidationPipe, Logger } from '@nestjs/common'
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
	private readonly logger = new Logger(PontosController.name)
	constructor(private pontoService: PontoService) {}

	@UsePipes(new ValidationPipe({ transform: true, whitelist: true }))
	@MessagePattern({ cmd: 'ler-pontos' })
	async lerPontos(params: LerPontosDto): Promise<LerPontosResponse> {
		this.logger.log('Handler ler-pontos chamado')
		try {
			return this.pontoService.lerPontos({ id: params.id })
		} catch (error) {
			this.logger.error('Erro no handler ler-pontos', error)
			throw error
		}
	}

	@UsePipes(new ValidationPipe({ transform: true, whitelist: true }))
	@MessagePattern({ cmd: 'salvar-pontos' })
	async salvarPontos(payload: {
		pontos: CreatePontoDto[]
	}): Promise<SalvarPontosResponse> {
		this.logger.log('Handler salvar-pontos chamado')
		try {
			new ArrayMinSizePipe(1).transform(payload.pontos)
			return this.pontoService.salvarPontos(payload)
		} catch (error) {
			this.logger.error('Erro no handler salvar-pontos', error)
			throw error
		}
	}

	@UsePipes(new ValidationPipe({ transform: true, whitelist: true }))
	@MessagePattern({ cmd: 'atualizar-pontos' })
	async atualizarPontos(payload: {
		params: PatchPontosParamsDto
		body: PatchPontoDto[]
	}): Promise<AtualizarPontosResponse> {
		this.logger.log('Handler atualizar-pontos chamado')
		try {
			new ArrayMinSizePipe(1).transform(payload.body)
			return this.pontoService.atualizarPontos({
				id: payload.params.id,
				pontos: payload.body
			})
		} catch (error) {
			this.logger.error('Erro no handler atualizar-pontos', error)
			throw error
		}
	}
}
