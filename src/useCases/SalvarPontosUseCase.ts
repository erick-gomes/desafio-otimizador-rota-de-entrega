import { Pontos } from '../models/pontos.model'
import { Rotas } from '../models/rotas.model'
import type { PontoDeEntregaDTO } from './dtos/PontoDeEntregaDTO'
import type { Types } from 'mongoose'

interface SalvarPontosUseCaseRequest {
	pontos: PontoDeEntregaDTO[]
}
interface SalvarPontosUseCaseResponse {
	id: Types.ObjectId
	ids: Types.ObjectId[]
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
