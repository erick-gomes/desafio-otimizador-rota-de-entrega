import { Pontos } from '../models/pontos.model'
import { Rotas } from '../models/rotas.model'
import type { IRota } from '../models/rotas.model'

interface SalvarPontosUseCaseRequest {
	pontos: IRota[]
}
interface SalvarPontosUseCaseResponse {
	id: IRota['_id']
	ids: IRota['pontos']
}

export class SalvarPontosUseCase {
	async execute({
		pontos,
	}: SalvarPontosUseCaseRequest): Promise<SalvarPontosUseCaseResponse> {
		const pontosInseridos = await Pontos.insertMany(pontos)
		const rota = await Rotas.insertOne({
			pontos: pontosInseridos.map((ponto) => ponto._id),
		})
		return {
			id: rota._id,
			ids: rota.pontos,
		}
	}
}
