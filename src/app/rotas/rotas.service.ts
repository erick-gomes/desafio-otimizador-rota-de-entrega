import { Inject, Injectable, NotFoundException } from '@nestjs/common'
import { Ponto } from 'src/app/pontos/pontos.entity'
import { IRotasRepository } from 'src/repositories/IRotasRepository'
import { ROTAS_REPOSITORY } from 'src/repositories/tokens'
import { RotaNotFoundError } from 'src/errors/rota-notfound.error'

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
	id: string
}
interface CalcularMelhorRotaDeEntregaUseCaseResponse {
	ordemRota: string[]
	distanciaTotal: number
}

@Injectable()
export class RotaService {
	constructor(
		@Inject(ROTAS_REPOSITORY) private rotaRepository: IRotasRepository
	) {}
	private calcularDistanciasEntrePontos(
		pontosDeEntrega: Ponto[]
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
		const rota = await this.rotaRepository.findByIdWithRefs(id)

		if (!rota) {
			throw new NotFoundException(new RotaNotFoundError().message)
		}

		let melhorRota: string[] = []
		let menorDistanciaTotal = Number.POSITIVE_INFINITY

		for (const { _id } of rota.pontos) {
			const { melhorRota: ordemRota, distanciaTotal } =
				this.calcularMelhorRotaParaPontoInicial({
					id: _id.toString(),
					pontosDeEntrega: rota.pontos
				})
			if (distanciaTotal < menorDistanciaTotal) {
				menorDistanciaTotal = distanciaTotal
				melhorRota = ordemRota
			}
		}

		return {
			ordemRota: melhorRota,
			distanciaTotal: menorDistanciaTotal
		}
	}
}
