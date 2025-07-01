import { Inject, Injectable } from '@nestjs/common'
import type { IPontosRepository } from 'src/repositories/IPontosRepository'
import { PontoNotFoundError } from 'src/useCases/errors/ponto-notfound.error'
import { Ponto } from './ponto.entity'
import { IRotasRepository } from 'src/repositories/IRotasRepository'
import { Rota } from 'src/rota/rota.entity'
import { PONTOS_REPOSITORY, ROTAS_REPOSITORY } from 'src/repositories/tokens'

interface LerPontoUseCaseRequest {
	id: string
}

interface LerPontoUseCaseResponse {
	id: Ponto['_id']
	x: Ponto['x']
	y: Ponto['y']
}

interface SalvarPontosUseCaseRequest {
	pontos: Ponto[]
}
interface SalvarPontosUseCaseResponse {
	id: Rota['_id']
	ids: Rota['pontos']
}

@Injectable()
export class PontoService {
	constructor(
		@Inject(PONTOS_REPOSITORY)
		private readonly pontoRepository: IPontosRepository,
		@Inject(ROTAS_REPOSITORY)
		private readonly rotaRepository: IRotasRepository
	) {}
	async lerPonto({
		id
	}: LerPontoUseCaseRequest): Promise<LerPontoUseCaseResponse> {
		const ponto = await this.pontoRepository.findById(id)
		if (!ponto) {
			throw new PontoNotFoundError()
		}

		return {
			id: ponto._id,
			x: ponto.x,
			y: ponto.y
		}
	}
	async salvarPontos({
		pontos
	}: SalvarPontosUseCaseRequest): Promise<SalvarPontosUseCaseResponse> {
		const pontosInseridos = await this.pontoRepository.createMany(pontos)
		const rota = await this.rotaRepository.create(pontosInseridos)
		return {
			id: rota._id,
			ids: rota.pontos
		}
	}
}
