import { Injectable } from '@nestjs/common'
import type { IRotasRepository } from '../IRotasRepository'
import { InjectModel } from '@nestjs/mongoose'
import { Model, Types } from 'mongoose'
import { IRota, Rota } from 'src/app/rotas/rotas.entity'

@Injectable()
export class MongooseRotasRepository implements IRotasRepository {
	constructor(@InjectModel(Rota.name) private rotaModel: Model<Rota>) {}
	async deleteById(id: string): Promise<void> {
		await this.rotaModel.deleteOne({ _id: id })
	}
	async create(rota: IRota): Promise<IRota> {
		const rotaCriada = new this.rotaModel(rota)
		const rotaSalva = await rotaCriada.save()
		return {
			_id: rotaSalva._id as Types.ObjectId,
			pontosId: rotaSalva.pontosId,
			ordemRota: rotaSalva.ordemRota,
			distanciaTotal: rotaSalva.distanciaTotal
		}
	}

	async findByPontosId(id: string): Promise<IRota | null> {
		const objectId = new Types.ObjectId(id)
		const rota = await this.rotaModel.findOne({ pontosId: objectId })
		if (!rota) {
			return null
		}
		return {
			_id: rota._id as Types.ObjectId,
			pontosId: rota.pontosId,
			ordemRota: rota.ordemRota,
			distanciaTotal: rota.distanciaTotal
		}
	}
}
