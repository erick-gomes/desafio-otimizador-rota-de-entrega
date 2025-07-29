import { PontosDocument } from '@single-repo/src/apps/pontos/pontos.schema'
import type { IPontosRepository } from '../IPontosRepository'
import { InjectModel } from '@nestjs/mongoose'
import { Model, Types } from 'mongoose'
import { Injectable } from '@nestjs/common'
import { Pontos } from '@single-repo/src/apps/pontos/pontos.entity'
import { PontosMapper } from '@single-repo/src/apps/pontos/pontos.mapper'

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
