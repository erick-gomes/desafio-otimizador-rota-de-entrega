import { Inject, Injectable, NotFoundException } from '@nestjs/common'
import { CreatePontoDto } from './dtos/create-ponto.dto'
import { Pontos } from '@app/common/entities/pontos.entity'
import { PatchPontoDto } from './dtos/patch-pontos.dto'
import {
	IPontosRepository,
	NestjsIntegrationPontosRepository
} from '../repositories/IPontosRepository'
import { Ponto } from '@app/common/entities/ponto.entity'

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
	async lerPontos({
		id
	}: LerPontosUseCaseRequest): Promise<LerPontosUseCaseResponse> {
		const conjuntoDePontos = await this.pontosRepository.findById(id)
		if (!conjuntoDePontos) {
			throw new NotFoundException('Pontos de entrega não encontrado.')
		}
		return {
			id: conjuntoDePontos.id.toString(),
			pontos: conjuntoDePontos.pontos
		}
	}
	async salvarPontos({
		pontos
	}: SalvarPontosUseCaseRequest): Promise<SalvarPontosUseCaseResponse> {
		const pontosEntity = Pontos.create({
			pontos: pontos.map((ponto) => Ponto.create(ponto))
		})
		const pontosInseridos = await this.pontosRepository.create(pontosEntity)
		return {
			id: pontosInseridos.id.toString(),
			ids: pontosInseridos.pontos.map((ponto) => ponto.id.toString())
		}
	}

	async atualizarPontos({
		id,
		pontos
	}: AtualizarPontosUseCaseRequest): Promise<AtualizarPontosUseCaseResponse> {
		const pontosEntity = Pontos.create({
			pontos: pontos.map((ponto) => Ponto.create(ponto))
		})
		const conjuntoDePontos = await this.pontosRepository.update(
			id,
			pontosEntity
		)

		if (!conjuntoDePontos) {
			throw new NotFoundException('Pontos de entrega não encontrado.')
		}

		return {
			id: conjuntoDePontos.id.toString(),
			pontos: conjuntoDePontos.pontos
		}
	}
}
