import { Injectable } from '@nestjs/common'
import type { IRotasRepository } from '../IRotasRepository'
import { InjectModel } from '@nestjs/mongoose'
import { Model, Types } from 'mongoose'
import { IRota, Rota } from 'src/app/rotas/rotas.entity'
import { IPontos } from 'src/app/pontos/pontos.entity'

@Injectable()
export class MongooseRotasRepository implements IRotasRepository {
	constructor(@InjectModel(Rota.name) private rotaModel: Model<Rota>) {}

	async findById(id: string): Promise<IRota | null> {
		const rota = await this.rotaModel.findById(id)
		if (!rota) {
			return null
		}
		return {
			_id: rota._id as Types.ObjectId,
			pontosId: rota.pontosId,
			pontos: rota.pontos
		}
	}
	async create(pontos: IPontos): Promise<IRota> {
		const rota = new this.rotaModel({
			pontosId: pontos._id,
			pontos: pontos.pontos
		})
		const rotaInserida = await rota.save()
		return {
			_id: rotaInserida._id as Types.ObjectId,
			pontosId: rotaInserida.pontosId,
			pontos: rotaInserida.pontos
		}
	}
}
