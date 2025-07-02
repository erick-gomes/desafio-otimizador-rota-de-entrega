import { IPontos } from 'src/app/pontos/pontos.entity'
import { IRota } from 'src/app/rotas/rotas.entity'

export interface IRotasRepository {
	findById(id: string): Promise<IRota | null>
	create(pontos: IPontos): Promise<IRota>
}
