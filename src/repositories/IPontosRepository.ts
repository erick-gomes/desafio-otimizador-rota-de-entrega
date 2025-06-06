import type { IPonto } from '../models/pontos.model'

export interface IPontosRepository {
	findById(id: string): Promise<IPonto | null>
	createMany(pontos: IPonto[]): Promise<IPonto[]>
}
