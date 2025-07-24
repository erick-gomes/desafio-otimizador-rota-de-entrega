import { Inject, Injectable, NotFoundException } from '@nestjs/common'
import { CreatePontoDto } from './dtos/create-ponto.dto'
import { Types } from 'mongoose'
import { Pontos } from './pontos.entity'
import { PatchPontoDto } from './dtos/patch-pontos.dto'
import {
	IPontosRepository,
	NestjsIntegrationPontosRepository
} from 'src/repositories/IPontosRepository'
import {
	IRotasRepository,
	NestjsIntegrationRotasRepository
} from 'src/repositories/IRotasRepository'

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

interface AtualizarPontosUseCaseRequest {
	id: string
	pontos: PatchPontoDto[]
}

interface AtualizarPontosUseCaseResponse {
	id: string
	pontos: { id: Types.ObjectId; x: number; y: number }[]
	message?: string
}

@Injectable()
export class PontoService {
	constructor(
		@Inject(NestjsIntegrationPontosRepository)
		private readonly pontosRepository: IPontosRepository,
		@Inject(NestjsIntegrationRotasRepository)
		private readonly rotasRepository: IRotasRepository
	) {}
	async lerPontos({
		id
	}: LerPontosUseCaseRequest): Promise<LerPontosUseCaseResponse> {
		const conjuntoDePontos = await this.pontosRepository.findById(id)
		if (!conjuntoDePontos) {
			throw new NotFoundException('Pontos de entrega não encontrado.')
		}

		return {
			id: String(conjuntoDePontos._id),
			pontos: conjuntoDePontos.pontos
		}
	}
	async salvarPontos({
		pontos
	}: SalvarPontosUseCaseRequest): Promise<SalvarPontosUseCaseResponse> {
		const pontosInseridos = await this.pontosRepository.create({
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

	async atualizarPontos({
		id,
		pontos
	}: AtualizarPontosUseCaseRequest): Promise<AtualizarPontosUseCaseResponse> {
		const conjuntoDePontos = await this.pontosRepository.update(id, {
			pontos: pontos.map((ponto) => ({
				id: new Types.ObjectId(ponto.id),
				x: ponto.x,
				y: ponto.y
			}))
		})

		if (!conjuntoDePontos) {
			throw new NotFoundException('Pontos de entrega não encontrado.')
		}

		const rotaExistente = await this.rotasRepository.findByPontosId(id)
		if (rotaExistente) {
			await this.rotasRepository.deleteById(String(rotaExistente._id!))
			return {
				id: String(conjuntoDePontos._id),
				pontos: conjuntoDePontos.pontos,
				message: 'Rota removida devido à atualização dos pontos.'
			}
		}

		return {
			id: String(conjuntoDePontos._id),
			pontos: conjuntoDePontos.pontos
		}
	}
}
