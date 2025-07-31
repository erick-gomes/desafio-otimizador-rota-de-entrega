import { Injectable } from '@nestjs/common'
import type { IRotasRepository } from '../IRotasRepository'
import { InjectModel } from '@nestjs/mongoose'
import { Model } from 'mongoose'
import { RotaDocument } from '@route-optimization-service/src/rota.schema'
import { Rota } from '@route-optimization-service/src/rota.entity'
import { RotaMapper } from '@route-optimization-service/src/rota.mapper'

@Injectable()
export class MongooseRotasRepository implements IRotasRepository {
	constructor(
		@InjectModel(RotaDocument.name) private rotaModel: Model<RotaDocument>
	) {}
	async findById(id: string) {
		const rota = await this.rotaModel.findById(id)
		if (!rota) {
			return null
		}
		return RotaMapper.toDomain(rota)
	}
	async deleteById(id: string) {
		await this.rotaModel.deleteOne({ _id: id })
	}
	async create(rota: Rota) {
		const rotaCriada = await this.rotaModel.create(
			RotaMapper.toPersistence(rota)
		)
		return RotaMapper.toDomain(rotaCriada)
	}

	async findByPontosId(id: string) {
		const rota = await this.rotaModel.findOne({ pontosId: id })
		if (!rota) {
			return null
		}
		return RotaMapper.toDomain(rota)
	}

	async findHistorico(options: {
		offset?: number
		limit?: number
		dataInicio?: Date
		dataFim?: Date
	}) {
		const query: Record<string, any> = {}
		if (options.dataInicio || options.dataFim) {
			const createdAt: Record<string, Date> = {}
			if (options.dataInicio) createdAt.$gte = options.dataInicio
			if (options.dataFim) createdAt.$lte = options.dataFim
			query.createdAt = createdAt
		}
		const rotas = await this.rotaModel
			.find(query)
			.sort({ createdAt: -1 })
			.skip(options.offset || 0)
			.limit(options.limit || 50)
		return rotas.map((rota) => RotaMapper.toDomain(rota))
	}
}
