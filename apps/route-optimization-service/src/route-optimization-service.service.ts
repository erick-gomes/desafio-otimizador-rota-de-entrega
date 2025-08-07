import { Inject, Injectable, NotFoundException } from '@nestjs/common'
import { Ponto } from '@app/common/entities/ponto.entity'
import {
	IRotasRepository,
	NestjsIntegrationRotasRepository
} from './repositories/IRotasRepository'
import { Pontos } from '@app/common/entities/pontos.entity'
import { SERVICE_POINTS_SERVICE } from './microservice.provider'
import { ClientProxy } from '@nestjs/microservices'
import { firstValueFrom } from 'rxjs'
import { Rota } from '../../../libs/common/src/entities/rota.entity'

type calcularDistanciasEntrePontosResponse = Map<string, Map<string, number>>

interface calcularDistanciaRequest {
	primeiroPontoDeEntrega: Ponto
	segundoPontoDeEntrega: Ponto
}

interface calcularDistanciaResponse {
	distancia: number
}

interface calcularMelhorRotaParaPontoInicialRequest {
	id: string
	pontosDeEntrega: Ponto[]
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

@Injectable()
export class RouteOptimizationServiceService {
	constructor(
		@Inject(NestjsIntegrationRotasRepository)
		private rotaRepository: IRotasRepository,
		@Inject(SERVICE_POINTS_SERVICE)
		private clientPontosService: ClientProxy
	) {}
	private calcularDistanciasEntrePontos(
		pontosDeEntrega: Pontos['pontos']
	): calcularDistanciasEntrePontosResponse {
		const matrizDeDistanciaEntrePontos: calcularDistanciasEntrePontosResponse =
			new Map()
		for (const pontoDeEntrega of pontosDeEntrega) {
			matrizDeDistanciaEntrePontos.set(
				pontoDeEntrega.id.toString(),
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
					.get(primeiroPontoDeEntrega.id.toString())
					?.set(segundoPontoDeEntrega.id.toString(), distancia)
				matrizDeDistanciaEntrePontos
					.get(segundoPontoDeEntrega.id.toString())
					?.set(primeiroPontoDeEntrega.id.toString(), distancia)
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
		const conjuntoDePontosObserver =
			this.clientPontosService.send<Pontos | null>(
				{ cmd: 'ler-pontos' },
				{
					id: pontosId
				}
			)
		const conjuntoDePontos = await firstValueFrom(conjuntoDePontosObserver)
		if (!conjuntoDePontos) {
			throw new NotFoundException('Conjunto de pontos não encontrado.')
		}

		const rotaExistente = await this.rotaRepository.findByPontosId(pontosId)
		if (rotaExistente) {
			return {
				id: rotaExistente.id.toString(),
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
					pontosDeEntrega: conjuntoDePontos.pontos
				})
			if (distanciaTotal < menorDistanciaTotal) {
				menorDistanciaTotal = distanciaTotal
				melhorRota = ordemRota
			}
		}
		const rotaEntity = Rota.create({
			pontosId,
			ordemRota: melhorRota,
			distanciaTotal: menorDistanciaTotal
		})
		const rotaInserida = await this.rotaRepository.create(rotaEntity)
		return {
			id: rotaInserida.id.toString(),
			ordemRota: rotaInserida.ordemRota,
			distanciaTotal: rotaInserida.distanciaTotal
		}
	}
}
