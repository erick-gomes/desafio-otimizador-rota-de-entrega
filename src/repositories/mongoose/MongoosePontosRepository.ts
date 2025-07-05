import { IPontos, Pontos } from 'src/app/pontos/pontos.entity'
import type { IPontosRepository } from '../IPontosRepository'
import { InjectModel } from '@nestjs/mongoose'
import { Model, Types } from 'mongoose'
import { Injectable } from '@nestjs/common'

@Injectable()
export class MongoosePontosRepository implements IPontosRepository {
	constructor(@InjectModel(Pontos.name) private pontosModel: Model<Pontos>) {}

	async update(id: string, data: Partial<IPontos>) {
		const conjuntoDePontos = await this.pontosModel.findByIdAndUpdate(
			id,
			{
				pontos: data.pontos?.map((ponto) => ({
					_id: new Types.ObjectId(ponto.id),
					x: ponto.x,
					y: ponto.y
				}))
			},
			{ new: true }
		)
		if (!conjuntoDePontos) {
			return null
		}
		return {
			_id: conjuntoDePontos._id as Types.ObjectId,
			pontos: conjuntoDePontos.pontos.map((ponto) => ({
				id: ponto._id,
				x: ponto.x,
				y: ponto.y
			}))
		}
	}
	async findById(id: string) {
		const conjuntoDePontos = await this.pontosModel.findById(id)
		if (!conjuntoDePontos) {
			return null
		}
		return {
			_id: conjuntoDePontos._id as Types.ObjectId,
			pontos: conjuntoDePontos.pontos.map((ponto) => ({
				id: ponto._id,
				x: ponto.x,
				y: ponto.y
			}))
		}
	}
	async create(data: IPontos) {
		const pontosInseridos = await this.pontosModel.create({
			_id: new Types.ObjectId(),
			pontos: data.pontos.map((ponto) => ({
				id: new Types.ObjectId(),
				x: ponto.x,
				y: ponto.y
			}))
		})
		return {
			_id: pontosInseridos._id as Types.ObjectId,
			pontos: pontosInseridos.pontos.map((ponto) => ({
				id: ponto._id,
				x: ponto.x,
				y: ponto.y
			}))
		}
	}
}
