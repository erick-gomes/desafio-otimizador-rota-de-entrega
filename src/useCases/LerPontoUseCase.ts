import type { IPonto } from '../models/pontos.model'
import { PontoNotFoundError } from './errors/ponto-notfound.error'
import type { IPontosRepository } from '../repositories/IPontosRepository'

interface LerPontoUseCaseRequest {
	id: string
}

interface LerPontoUseCaseResponse {
	id: IPonto['_id']
	x: IPonto['x']
	y: IPonto['y']
}

export class LerPontoUseCase {
	constructor(private pontosRepository: IPontosRepository) {}
	async execute({
		id,
	}: LerPontoUseCaseRequest): Promise<LerPontoUseCaseResponse> {
		const ponto = await this.pontosRepository.findById(id)
		if (!ponto) {
			throw new PontoNotFoundError()
		}

		return {
			id: ponto._id,
			x: ponto.x,
			y: ponto.y,
		}
	}
}
