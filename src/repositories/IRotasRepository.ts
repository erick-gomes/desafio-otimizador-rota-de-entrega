import { Ponto } from 'src/pontos/ponto.entity'
import { Rota } from 'src/rota/rota.entity'

export interface IRotasRepository {
	findByIdWithRefs(id: string): Promise<(Rota & { pontos: Ponto[] }) | null>
	create(pontos: Ponto[]): Promise<Rota>
}
