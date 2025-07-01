/* import { Types } from 'mongoose'
import type { IRota } from '../../models/rotas.model'
import type { IRotasRepository } from '../IRotasRepository'
import type { IPonto } from '../../models/pontos.model'

export class InMemoryRotasRepository implements IRotasRepository {
	private rotas: (IRota & { pontos: IPonto[] })[] = []
	findByIdWithRefs(
		id: string,
	): Promise<(IRota & { pontos: IPonto[] }) | null> {
		const rota = this.rotas.find((rota) => rota._id.toString() === id)
		return Promise.resolve(rota || null)
	}
	create(pontos: IPonto[]): Promise<IRota> {
		const newRota = {
			_id: new Types.ObjectId(),
			pontos,
		}
		this.rotas.push(newRota as IRota & { pontos: IPonto[] })
		return Promise.resolve({
			...newRota,
			pontos: newRota.pontos.map((ponto) => ponto._id),
		})
	}
}
 */
