import { IRota } from 'src/app/rotas/rotas.entity'

export interface IRotasRepository {
	findByPontosId(id: string): Promise<IRota | null>
	create(rota: IRota): Promise<IRota>
	deleteById(id: string): Promise<void>
}
