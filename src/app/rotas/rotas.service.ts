import { Inject, Injectable, NotFoundException } from '@nestjs/common'
import { Pontos } from 'src/app/pontos/pontos.entity'
import { IRotasRepository } from 'src/repositories/IRotasRepository'
import { PONTOS_REPOSITORY, ROTAS_REPOSITORY } from 'src/repositories/tokens'
import { RotaNotFoundError } from 'src/errors/rota-notfound.error'
import { IPontosRepository } from 'src/repositories/IPontosRepository'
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
	id: string
}
interface CalcularMelhorRotaDeEntregaUseCaseResponse {
	ordemRota: string[]
	distanciaTotal: number
}

@Injectable()
export class RotaService {
	constructor(
		@Inject(ROTAS_REPOSITORY) private rotaRepository: IRotasRepository,
		@Inject(PONTOS_REPOSITORY) private pontosRepository: IPontosRepository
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
		id
	}: CalcularMelhorRotaDeEntregaUseCaseRequest): Promise<CalcularMelhorRotaDeEntregaUseCaseResponse> {
		const conjuntoDePontos = await this.pontosRepository.findById(id)

		if (!conjuntoDePontos) {
			throw new NotFoundException(new RotaNotFoundError().message)
		}

		const rotaExistente = await this.rotaRepository.findById(id)
		if (rotaExistente) {
			return {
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
			pontosId: new Types.ObjectId(id),
			ordemRota: melhorRota.map((pontoId) => new Types.ObjectId(pontoId)),
			distanciaTotal: menorDistanciaTotal
		})
		return {
			ordemRota: rotaInserida.ordemRota.map((pontoId) => pontoId.toString()),
			distanciaTotal: rotaInserida.distanciaTotal
		}
	}
}
