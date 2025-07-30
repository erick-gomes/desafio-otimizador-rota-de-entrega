import { Inject, Injectable, NotFoundException } from '@nestjs/common'
import { CreatePontoDto } from './dtos/create-ponto.dto'
import { Pontos } from './pontos.entity'
import { PatchPontoDto } from './dtos/patch-pontos.dto'
import {
	IPontosRepository,
	NestjsIntegrationPontosRepository
} from '../repositories/IPontosRepository'
import { Ponto } from './ponto.entity'
import {
	SalvarPontosPayload,
	SalvarPontosResponse,
	LerPontosPayload,
	LerPontosResponse,
	AtualizarPontosPayload,
	AtualizarPontosResponse
} from '@app/common/contracts/points.contract'

interface LerPontosUseCaseRequest {
	id: string
}

interface LerPontosUseCaseResponse {
	id: string
	pontos: Ponto[]
}

interface SalvarPontosUseCaseRequest {
	pontos: CreatePontoDto[]
}
interface SalvarPontosUseCaseResponse {
	id: string
	ids: string[]
}

interface AtualizarPontosUseCaseRequest {
	id: string
	pontos: PatchPontoDto[]
}

interface AtualizarPontosUseCaseResponse {
	id: string
	pontos: Ponto[]
	message?: string
}

@Injectable()
export class PontoService {
	constructor(
		@Inject(NestjsIntegrationPontosRepository)
		private readonly pontosRepository: IPontosRepository
	) {}
	async lerPontos(payload: LerPontosPayload): Promise<LerPontosResponse> {
		const conjuntoDePontos = await this.pontosRepository.findById(payload.id)
		if (!conjuntoDePontos) {
			throw new NotFoundException('Pontos de entrega não encontrado.')
		}
		return {
			id: conjuntoDePontos.id.toString(),
			pontos: conjuntoDePontos.pontos.map((ponto) => ({
				id: ponto.id.toString(),
				x: ponto.x,
				y: ponto.y
			}))
		}
	}

	async salvarPontos(
		payload: SalvarPontosPayload
	): Promise<SalvarPontosResponse> {
		const pontosEntity = Pontos.create({
			pontos: payload.pontos.map((ponto) => Ponto.create(ponto))
		})
		const pontosInseridos = await this.pontosRepository.create(pontosEntity)
		return {
			id: pontosInseridos.id.toString(),
			ids: pontosInseridos.pontos.map((ponto) => ponto.id.toString()),
			message: 'Pontos cadastrados com sucesso.'
		}
	}

	async atualizarPontos(
		payload: AtualizarPontosPayload
	): Promise<AtualizarPontosResponse> {
		const pontosEntity = Pontos.create({
			pontos: payload.pontos.map((ponto) => Ponto.create(ponto))
		})
		const conjuntoDePontos = await this.pontosRepository.update(
			payload.id,
			pontosEntity
		)

		if (!conjuntoDePontos) {
			throw new NotFoundException('Pontos de entrega não encontrado.')
		}

		return {
			id: conjuntoDePontos.id.toString(),
			pontos: conjuntoDePontos.pontos.map((ponto) => ({
				id: ponto.id.toString(),
				x: ponto.x,
				y: ponto.y
			}))
		}
	}
}
