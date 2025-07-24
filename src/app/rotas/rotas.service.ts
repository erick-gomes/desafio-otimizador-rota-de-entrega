import { Inject, Injectable, NotFoundException } from '@nestjs/common'
import {
	IRotasRepository,
	NestjsIntegrationRotasRepository
} from '../../repositories/IRotasRepository'
import {
	IPontosRepository,
	NestjsIntegrationPontosRepository
} from '../../repositories/IPontosRepository'
import { Pontos } from '../pontos/pontos.entity'
import { HistoricoRotaResponse } from './rotas.entity'
import { Types } from 'mongoose'

type calcularDistanciasEntrePontosResponse = Map<string, Map<string, number>>

interface calcularDistanciaRequest {
	primeiroPontoDeEntrega: Pontos['pontos'][0]
	segundoPontoDeEntrega: Pontos['pontos'][0]
}

interface calcularDistanciaResponse {
	distancia: number
}

interface calcularMelhorRotaParaPontoInicialRequest {
	id: string
	pontosDeEntrega: { _id: Types.ObjectId; x: number; y: number }[]
}

interface calcularMelhorRotaParaPontoInicialResponse {
	melhorRota: string[]
	distanciaTotal: number
}
interface CalcularMelhorRotaDeEntregaUseCaseRequest {
	pontosId: string
}
interface CalcularMelhorRotaDeEntregaUseCaseResponse {
	id: string
	ordemRota: string[]
	distanciaTotal: number
}

interface DeletarRotaDeEntregaUseCaseRequest {
	id: string
}

@Injectable()
export class RotaService {
	constructor(
		@Inject(NestjsIntegrationRotasRepository)
		private rotaRepository: IRotasRepository,
		@Inject(NestjsIntegrationPontosRepository)
		private pontosRepository: IPontosRepository
	) {}
	private calcularDistanciasEntrePontos(
		pontosDeEntrega: Pontos['pontos']
	): calcularDistanciasEntrePontosResponse {
		const matrizDeDistanciaEntrePontos: calcularDistanciasEntrePontosResponse =
			new Map()
		for (const pontoDeEntrega of pontosDeEntrega) {
			matrizDeDistanciaEntrePontos.set(
				String(pontoDeEntrega._id),
				new Map<string, number>()
			)
		}
		for (let i = 0; i < pontosDeEntrega.length; i++) {
			for (let j = i + 1; j < pontosDeEntrega.length; j++) {
				const primeiroPontoDeEntrega = pontosDeEntrega[i]
				const segundoPontoDeEntrega = pontosDeEntrega[j]
				const { distancia } = this.calcularDistancia({
					primeiroPontoDeEntrega,
					segundoPontoDeEntrega
				})
				matrizDeDistanciaEntrePontos
					.get(String(primeiroPontoDeEntrega._id))
					?.set(String(segundoPontoDeEntrega._id), distancia)
				matrizDeDistanciaEntrePontos
					.get(String(segundoPontoDeEntrega._id))
					?.set(String(primeiroPontoDeEntrega._id), distancia)
			}
		}
		return matrizDeDistanciaEntrePontos
	}

	public calcularDistancia({
		primeiroPontoDeEntrega,
		segundoPontoDeEntrega
	}: calcularDistanciaRequest): calcularDistanciaResponse {
		const distanciaX = segundoPontoDeEntrega.x - primeiroPontoDeEntrega.x
		const distanciaY = segundoPontoDeEntrega.y - primeiroPontoDeEntrega.y
		return {
			distancia: Math.sqrt(distanciaX ** 2 + distanciaY ** 2)
		}
	}
	private calcularMelhorRotaParaPontoInicial({
		id,
		pontosDeEntrega
	}: calcularMelhorRotaParaPontoInicialRequest): calcularMelhorRotaParaPontoInicialResponse {
		const distanciaEntrePontos =
			this.calcularDistanciasEntrePontos(pontosDeEntrega)
		const pontosVisitados = new Set<string>()
		const melhorRota: string[] = []
		let distanciaTotal = 0
		let pontoAtualId = id

		do {
			melhorRota.push(pontoAtualId)
			pontosVisitados.add(pontoAtualId)

			const vizinhos = distanciaEntrePontos.get(pontoAtualId)
			if (!vizinhos) break

			let menorVizinhoId: string | null = null
			let menorDistancia = Number.POSITIVE_INFINITY

			for (const [vizinhoId, distancia] of vizinhos.entries()) {
				if (!pontosVisitados.has(vizinhoId) && distancia < menorDistancia) {
					menorDistancia = distancia
					menorVizinhoId = vizinhoId
				}
			}

			if (!menorVizinhoId) break

			pontoAtualId = menorVizinhoId
			distanciaTotal += menorDistancia
		} while (pontosVisitados.size < pontosDeEntrega.length)
		return {
			melhorRota,
			distanciaTotal
		}
	}
	async calcularMelhorRotaDeEntrega({
		pontosId
	}: CalcularMelhorRotaDeEntregaUseCaseRequest): Promise<CalcularMelhorRotaDeEntregaUseCaseResponse> {
		const conjuntoDePontos = await this.pontosRepository.findById(pontosId)

		if (!conjuntoDePontos) {
			throw new NotFoundException('Conjunto de pontos não encontrado.')
		}

		const rotaExistente = await this.rotaRepository.findByPontosId(pontosId)
		if (rotaExistente) {
			return {
				id: String(rotaExistente._id),
				ordemRota: rotaExistente.ordemRota.map((pontoId) => pontoId.toString()),
				distanciaTotal: rotaExistente.distanciaTotal
			}
		}

		let melhorRota: string[] = []
		let menorDistanciaTotal = Number.POSITIVE_INFINITY

		for (const { id } of conjuntoDePontos.pontos) {
			const { melhorRota: ordemRota, distanciaTotal } =
				this.calcularMelhorRotaParaPontoInicial({
					id: id.toString(),
					pontosDeEntrega: conjuntoDePontos.pontos.map((ponto) => ({
						_id: ponto.id,
						x: ponto.x,
						y: ponto.y
					}))
				})
			if (distanciaTotal < menorDistanciaTotal) {
				menorDistanciaTotal = distanciaTotal
				melhorRota = ordemRota
			}
		}
		const rotaInserida = await this.rotaRepository.create({
			pontosId: new Types.ObjectId(pontosId),
			ordemRota: melhorRota.map((pontoId) => new Types.ObjectId(pontoId)),
			distanciaTotal: menorDistanciaTotal
		})
		return {
			id: String(rotaInserida._id),
			ordemRota: rotaInserida.ordemRota.map((pontoId) => pontoId.toString()),
			distanciaTotal: rotaInserida.distanciaTotal
		}
	}

	async deletarRota({
		id
	}: DeletarRotaDeEntregaUseCaseRequest): Promise<void> | never {
		const rota = await this.rotaRepository.findById(id)
		if (!rota) {
			throw new NotFoundException('Rota não encontrada.')
		}
		await this.rotaRepository.deleteById(id)
	}

	async getHistoricoRotas(query: {
		offset?: number
		limit?: number
		dataInicio?: string
		dataFim?: string
	}): Promise<HistoricoRotaResponse[]> {
		const { offset, limit, dataInicio, dataFim } = query
		const rotas = await this.rotaRepository.findHistorico({
			offset,
			limit,
			dataInicio: dataInicio ? new Date(dataInicio) : undefined,
			dataFim: dataFim ? new Date(dataFim) : undefined
		})
		return rotas.map((rota) => ({
			id: rota._id?.toString?.() ?? '',
			pontosId: rota.pontosId?.toString?.() ?? '',
			ordemRota: Array.isArray(rota.ordemRota)
				? rota.ordemRota.map((p) => p?.toString?.() ?? '')
				: [],
			distanciaTotal: rota.distanciaTotal,
			createdAt: rota.createdAt
				? rota.createdAt.toISOString().slice(0, 10)
				: undefined
		}))
	}
}
