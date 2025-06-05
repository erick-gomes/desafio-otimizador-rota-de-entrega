import { Pontos, type IPonto } from '../models/pontos.model'
import { PontoNotFoundError } from './errors/ponto-notfound.error'

interface LerPontoUseCaseRequest {
	id: string
}

interface LerPontoUseCaseResponse {
	id: IPonto['_id']
	x: IPonto['x']
	y: IPonto['y']
}

export class LerPontoUseCase {
	async execute({
		id,
	}: LerPontoUseCaseRequest): Promise<LerPontoUseCaseResponse> {
		const ponto = await Pontos.findOne({ _id: id })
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
