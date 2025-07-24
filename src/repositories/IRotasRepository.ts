import { IRota } from 'src/app/rotas/rotas.entity'

export const NestjsIntegrationRotasRepository = Symbol('ROTAS_REPOSITORY')
export interface IRotasRepository {
	findById(id: string): Promise<IRota | null>
	findByPontosId(id: string): Promise<IRota | null>
	create(rota: IRota): Promise<IRota>
	deleteById(id: string): Promise<void>
	findHistorico(options: {
		offset?: number
		limit?: number
		dataInicio?: Date
		dataFim?: Date
	}): Promise<IRota[]> // retorna rotas ordenadas por data de criação (mais recente primeiro)
}
