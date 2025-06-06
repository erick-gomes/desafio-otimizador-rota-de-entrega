import type { IPonto } from '../models/pontos.model'
import type { IRota } from '../models/rotas.model'
import type { IPontosRepository } from '../repositories/IPontosRepository'
import type { IRotasRepository } from '../repositories/IRotasRepository'

interface SalvarPontosUseCaseRequest {
	pontos: IPonto[]
}
interface SalvarPontosUseCaseResponse {
	id: IRota['_id']
	ids: IRota['pontos']
}

export class SalvarPontosUseCase {
	constructor(
		private pontosRepository: IPontosRepository,
		private rotasRepository: IRotasRepository,
	) {}

	async execute({
		pontos,
	}: SalvarPontosUseCaseRequest): Promise<SalvarPontosUseCaseResponse> {
		const pontosInseridos = await this.pontosRepository.createMany(pontos)
		const rota = await this.rotasRepository.create(pontosInseridos)
		return {
			id: rota._id,
			ids: rota.pontos,
		}
	}
}
