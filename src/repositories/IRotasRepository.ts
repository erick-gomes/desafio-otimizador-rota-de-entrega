import type { IPonto } from '../models/pontos.model'
import type { IRota } from '../models/rotas.model'

export interface IRotasRepository {
	findByIdWithRefs(
		id: string,
	): Promise<(IRota & { pontos: IPonto['_id'][] }) | null>
	create(pontos: IPonto[]): Promise<IRota>
}
