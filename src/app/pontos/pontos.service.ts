import { Inject, Injectable, NotFoundException } from '@nestjs/common'
import type { IPontosRepository } from 'src/repositories/IPontosRepository'
import { PontoNotFoundError } from 'src/errors/ponto-notfound.error'
import { Ponto } from './pontos.entity'
import { IRotasRepository } from 'src/repositories/IRotasRepository'
import { Rota } from 'src/app/rotas/rotas.entity'
import { PONTOS_REPOSITORY, ROTAS_REPOSITORY } from 'src/repositories/tokens'
import { CreatePontoDto } from './dtos/create-ponto.dto'

interface LerPontoUseCaseRequest {
	id: string
}

interface LerPontoUseCaseResponse {
	id: Ponto['_id']
	x: Ponto['x']
	y: Ponto['y']
}

interface SalvarPontosUseCaseRequest {
	pontos: CreatePontoDto[]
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
			throw new NotFoundException(new PontoNotFoundError().message)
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
