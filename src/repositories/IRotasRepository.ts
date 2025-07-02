import { IRota } from 'src/app/rotas/rotas.entity'

export interface IRotasRepository {
	findById(id: string): Promise<IRota | null>
	create(rota: IRota): Promise<IRota>
}
