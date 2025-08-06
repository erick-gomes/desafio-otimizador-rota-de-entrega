import { Pontos } from '@app/common/entities/pontos.entity'

export const NestjsIntegrationPontosRepository = Symbol('PONTOS_REPOSITORY')
export interface IPontosRepository {
	findById(id: string): Promise<Pontos | null>
	create(data: Pontos): Promise<Pontos>
	update(id: string, data: Pontos): Promise<Pontos | null>
}
