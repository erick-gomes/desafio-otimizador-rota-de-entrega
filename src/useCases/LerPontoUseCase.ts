import { Pontos, type IPonto } from '../models/pontos.model'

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
		if (!ponto) throw new Error('Ponto não encontrado')

		return {
			id: ponto._id,
			x: ponto.x,
			y: ponto.y,
		}
	}
}
