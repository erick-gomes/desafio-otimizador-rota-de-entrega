/* import type { IPonto } from '../models/pontos.model'
import { RotaNotFoundError } from './errors/rota-notfound.error'
import type { IRotasRepository } from '../repositories/IRotasRepository'

type calcularDistanciasEntrePontosResponse = Map<string, Map<string, number>>

interface calcularDistanciaRequest {
	primeiroPontoDeEntrega: IPonto
	segundoPontoDeEntrega: IPonto
}

interface calcularDistanciaResponse {
	distancia: number
}

interface calcularMelhorRotaParaPontoInicialRequest {
	id: string
	pontosDeEntrega: IPonto[]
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

export class CalcularMelhorRotaDeEntregaUseCase {
	constructor(private rotasRepository: IRotasRepository) {}
	private calcularDistanciasEntrePontos(
		pontosDeEntrega: IPonto[],
	): calcularDistanciasEntrePontosResponse {
		const matrizDeDistanciaEntrePontos: calcularDistanciasEntrePontosResponse =
			new Map()
		for (const pontoDeEntrega of pontosDeEntrega) {
			matrizDeDistanciaEntrePontos.set(
				pontoDeEntrega._id.toString(),
				new Map<string, number>(),
			)
		}
		for (let i = 0; i < pontosDeEntrega.length; i++) {
			for (let j = i + 1; j < pontosDeEntrega.length; j++) {
				const primeiroPontoDeEntrega = pontosDeEntrega[i]
				const segundoPontoDeEntrega = pontosDeEntrega[j]
				const { distancia } = this.calcularDistancia({
					primeiroPontoDeEntrega,
					segundoPontoDeEntrega,
				})
				matrizDeDistanciaEntrePontos
					.get(primeiroPontoDeEntrega._id.toString())
					?.set(segundoPontoDeEntrega._id.toString(), distancia)
				matrizDeDistanciaEntrePontos
					.get(segundoPontoDeEntrega._id.toString())
					?.set(primeiroPontoDeEntrega._id.toString(), distancia)
			}
		}
		return matrizDeDistanciaEntrePontos
	}

	public calcularDistancia({
		primeiroPontoDeEntrega,
		segundoPontoDeEntrega,
	}: calcularDistanciaRequest): calcularDistanciaResponse {
		const distanciaX = segundoPontoDeEntrega.x - primeiroPontoDeEntrega.x
		const distanciaY = segundoPontoDeEntrega.y - primeiroPontoDeEntrega.y
		return {
			distancia: Math.sqrt(distanciaX ** 2 + distanciaY ** 2),
		}
	}
	private calcularMelhorRotaParaPontoInicial({
		id,
		pontosDeEntrega,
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
				if (
					!pontosVisitados.has(vizinhoId) &&
					distancia < menorDistancia
				) {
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
			distanciaTotal,
		}
	}

	async execute({
		id,
	}: CalcularMelhorRotaDeEntregaUseCaseRequest): Promise<CalcularMelhorRotaDeEntregaUseCaseResponse> {
		const rota = await this.rotasRepository.findByIdWithRefs(id)

		if (!rota) {
			throw new RotaNotFoundError()
		}

		let melhorRota: string[] = []
		let menorDistanciaTotal = Number.POSITIVE_INFINITY

		for (const { _id } of rota.pontos) {
			const { melhorRota: ordemRota, distanciaTotal } =
				this.calcularMelhorRotaParaPontoInicial({
					id: _id.toString(),
					pontosDeEntrega: rota.pontos,
				})
			if (distanciaTotal < menorDistanciaTotal) {
				menorDistanciaTotal = distanciaTotal
				melhorRota = ordemRota
			}
		}

		return {
			ordemRota: melhorRota,
			distanciaTotal: menorDistanciaTotal,
		}
	}
}
 */
