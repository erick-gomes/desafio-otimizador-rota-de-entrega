import type { IRotasRepository } from '../IRotasRepository'
import { type IRota, Rotas } from '../../models/rotas.model'
import type { IPonto } from '../../models/pontos.model'

export class MongooseRotasRepository implements IRotasRepository {
	findByIdWithRefs(
		id: string,
	): Promise<(IRota & { pontos: IPonto['_id'][] }) | null> {
		return Rotas.findById(id)
			.populate<{ pontos: IPonto[] }>('pontos')
			.lean<IRota & { pontos: IPonto['_id'][] }>()
	}
	create(pontos: IPonto[]): Promise<IRota> {
		return Rotas.insertOne({ pontos: pontos.map((ponto) => ponto._id) })
	}
}
