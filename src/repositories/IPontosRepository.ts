import type { Ponto } from '../ponto/ponto.entity'

export interface IPontosRepository {
	findById(id: string): Promise<Ponto | null>
	createMany(pontos: Ponto[]): Promise<Ponto[]>
}
