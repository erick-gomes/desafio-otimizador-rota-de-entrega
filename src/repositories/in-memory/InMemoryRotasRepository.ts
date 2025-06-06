import { Types } from 'mongoose'
import type { IRota } from '../../models/rotas.model'
import type { IRotasRepository } from '../IRotasRepository'
import type { IPonto } from '../../models/pontos.model'

export class InMemoryRotasRepository implements IRotasRepository {
	private rotas: (IRota & { pontos: IPonto['_id'][] })[] = []
	findByIdWithRefs(
		id: string,
	): Promise<(IRota & { pontos: IPonto['_id'][] }) | null> {
		const rota = this.rotas.find((rota) => rota._id.toString() === id)
		if (!rota) {
			return Promise.resolve(null)
		}
		return Promise.resolve(rota)
	}
	create(pontos: IPonto[]): Promise<IRota> {
		const rota = {
			_id: new Types.ObjectId(),
			pontos: pontos.map((ponto) => ponto._id),
		}
		this.rotas.push(rota)
		return Promise.resolve(rota)
	}
}
