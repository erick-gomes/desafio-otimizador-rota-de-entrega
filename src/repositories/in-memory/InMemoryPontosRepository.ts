/* import type { IPonto } from '../../models/pontos.model'
import type { IPontosRepository } from '../IPontosRepository'

export class InMemoryPontosRepository implements IPontosRepository {
	private pontos: IPonto[] = []

	findById(id: string): Promise<IPonto | null> {
		const ponto = this.pontos.find((p) => p._id.toString() === id)
		return Promise.resolve(
			(ponto && { ...ponto, id: ponto._id.toString() }) || null,
		)
	}

	createMany(pontos: IPonto[]): Promise<IPonto[]> {
		this.pontos.push(...pontos)
		return Promise.resolve(pontos)
	}
}
 */
