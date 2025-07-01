import type { Ponto } from '../pontos/ponto.entity'

export interface IPontosRepository {
	findById(id: string): Promise<Ponto | null>
	createMany(pontos: Ponto[]): Promise<Ponto[]>
}
