import type { IPontos } from '../app/pontos/pontos.entity'

export interface IPontosRepository {
	findById(id: string): Promise<IPontos | null>
	create(data: IPontos): Promise<IPontos>
}
