import { Inject, Injectable, NotFoundException } from '@nestjs/common'
import type { IPontosRepository } from 'src/repositories/IPontosRepository'
import { PontoNotFoundError } from 'src/errors/ponto-notfound.error'
import { PONTOS_REPOSITORY } from 'src/repositories/tokens'
import { CreatePontoDto } from './dtos/create-ponto.dto'
import { Types } from 'mongoose'
import { Pontos } from './pontos.entity'

interface LerPontosUseCaseRequest {
	id: string
}

interface LerPontosUseCaseResponse {
	id: string
	pontos: { id: Types.ObjectId; x: number; y: number }[]
}

interface SalvarPontosUseCaseRequest {
	pontos: CreatePontoDto[]
}
interface SalvarPontosUseCaseResponse {
	id: Pontos['_id']
	ids: Array<Types.ObjectId>
}

@Injectable()
export class PontoService {
	constructor(
		@Inject(PONTOS_REPOSITORY)
		private readonly pontoRepository: IPontosRepository
	) {}
	async lerPontos({
		id
	}: LerPontosUseCaseRequest): Promise<LerPontosUseCaseResponse> {
		const conjuntoDePontos = await this.pontoRepository.findById(id)
		if (!conjuntoDePontos) {
			throw new NotFoundException(new PontoNotFoundError().message)
		}

		return {
			id: String(conjuntoDePontos._id),
			pontos: conjuntoDePontos.pontos
		}
	}
	async salvarPontos({
		pontos
	}: SalvarPontosUseCaseRequest): Promise<SalvarPontosUseCaseResponse> {
		const pontosInseridos = await this.pontoRepository.create({
			pontos: pontos.map((ponto) => ({
				id: new Types.ObjectId(),
				x: ponto.x,
				y: ponto.y
			}))
		})
		return {
			id: pontosInseridos._id,
			ids: pontosInseridos.pontos.map((ponto) => ponto.id)
		}
	}
}
