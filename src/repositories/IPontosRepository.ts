import type { IPontos } from '../app/pontos/pontos.entity'

export const NestjsIntegrationPontosRepository = Symbol('PONTOS_REPOSITORY')
export interface IPontosRepository {
	findById(id: string): Promise<IPontos | null>
	create(data: IPontos): Promise<IPontos>
	update(id: string, data: Partial<IPontos>): Promise<IPontos | null>
}
