import { type IPonto, Pontos } from '../../models/pontos.model'
import type { IPontosRepository } from '../IPontosRepository'

export class MongoosePontosRepository implements IPontosRepository {
	findById(id: string): Promise<IPonto | null> {
		return Pontos.findOne({ _id: id })
	}
	createMany(pontos: IPonto[]): Promise<IPonto[]> {
		return Pontos.insertMany(pontos)
	}
}
