import { PontosDocument } from '@points-service/src/pontos/pontos.schema'
import type { IPontosRepository } from '../IPontosRepository'
import { InjectModel } from '@nestjs/mongoose'
import { Model } from 'mongoose'
import { Injectable } from '@nestjs/common'
import { Pontos } from '@app/common/entities/pontos.entity'
import { PontosMapper } from '@points-service/src/pontos/pontos.mapper'

@Injectable()
export class MongoosePontosRepository implements IPontosRepository {
	constructor(
		@InjectModel(PontosDocument.name) private pontosModel: Model<PontosDocument>
	) {}

	async update(id: string, data: Pontos) {
		const { pontos } = PontosMapper.toPersistence(data)
		const conjuntoDePontos = await this.pontosModel.findByIdAndUpdate(
			id,
			{
				pontos
			},
			{ new: true }
		)
		if (!conjuntoDePontos) {
			return null
		}
		return PontosMapper.toDomain(conjuntoDePontos)
	}
	async findById(id: string) {
		const conjuntoDePontos = await this.pontosModel.findById(id)
		if (!conjuntoDePontos) {
			return null
		}
		return PontosMapper.toDomain(conjuntoDePontos)
	}
	async create(data: Pontos) {
		const pontosInseridos = await this.pontosModel.create(
			PontosMapper.toPersistence(data)
		)
		return PontosMapper.toDomain(pontosInseridos)
	}
}
