import { CreatePontoDto } from 'src/app/pontos/dtos/create.dto'
import type { Ponto } from '../app/pontos/pontos.entity'

export interface IPontosRepository {
	findById(id: string): Promise<Ponto | null>
	createMany(pontos: CreatePontoDto[]): Promise<Ponto[]>
}
