import { Ponto } from 'src/app/pontos/pontos.entity'
import { Rota } from 'src/app/rotas/rotas.entity'

export interface IRotasRepository {
	findByIdWithRefs(id: string): Promise<(Rota & { pontos: Ponto[] }) | null>
	create(pontos: Ponto[]): Promise<Rota>
}
