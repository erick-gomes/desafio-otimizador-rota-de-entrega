import type { IPonto } from '../../models/pontos.model'
import type { IPontosRepository } from '../IPontosRepository'
import { Types } from 'mongoose'

export class InMemoryPontosRepository implements IPontosRepository {
	private pontos: IPonto[] = []

	findById(id: string): Promise<IPonto | null> {
		const ponto = this.pontos.find((p) => p._id === new Types.ObjectId(id))
		return Promise.resolve(ponto || null)
	}

	createMany(pontos: IPonto[]): Promise<IPonto[]> {
		this.pontos.push(...pontos)
		return Promise.resolve(pontos)
	}
}
