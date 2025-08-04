import { Inject, Injectable, NotFoundException } from '@nestjs/common'
import { CreatePontoDto } from '@app/common/dtos/points-service/create-ponto.dto'
import { Pontos } from '@app/common/entities/pontos.entity'
import { PatchPontoDto } from '@app/common/dtos/points-service/patch-pontos.dto'
import {
	IPontosRepository,
	NestjsIntegrationPontosRepository
} from '../repositories/IPontosRepository'
import { Ponto } from '@app/common/entities/ponto.entity'
import {
	SalvarPontosPayload,
	SalvarPontosResponse,
	LerPontosPayload,
	LerPontosResponse,
	AtualizarPontosPayload,
	AtualizarPontosResponse
} from '@app/common/contracts/points.contract'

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
