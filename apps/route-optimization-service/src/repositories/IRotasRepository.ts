import { Rota } from '@route-optimization-service/src/rota.entity'

export const NestjsIntegrationRotasRepository = Symbol('ROTAS_REPOSITORY')
export interface IRotasRepository {
	findById(id: string): Promise<Rota | null>
	findByPontosId(id: string): Promise<Rota | null>
	create(rota: Rota): Promise<Rota>
	deleteById(id: string): Promise<void>
	findHistorico(options: {
		offset?: number
		limit?: number
		dataInicio?: Date
		dataFim?: Date
	}): Promise<Rota[]> // retorna rotas ordenadas por data de criação (mais recente primeiro)
}
