import type { Ponto } from '../app/pontos/pontos.entity'

export interface IPontosRepository {
	findById(id: string): Promise<Ponto | null>
	createMany(pontos: Ponto[]): Promise<Ponto[]>
}
