import { Injectable } from '@nestjs/common'
import type { IRotasRepository } from '../IRotasRepository'
import { InjectModel } from '@nestjs/mongoose'
import { Model } from 'mongoose'
import { Ponto } from 'src/pontos/ponto.entity'
import { Rota } from 'src/rota/rota.entity'

@Injectable()
export class MongooseRotasRepository implements IRotasRepository {
	constructor(@InjectModel(Rota.name) private rotaModel: Model<Rota>) {}
	findByIdWithRefs(id: string): Promise<(Rota & { pontos: Ponto[] }) | null> {
		return this.rotaModel
			.findById(id)
			.populate<{ pontos: Ponto[] }>('pontos')
			.lean<Rota & { pontos: Ponto[] }>()
	}
	create(pontos: Ponto[]): Promise<Rota> {
		return this.rotaModel.insertOne({
			pontos: pontos.map((ponto) => ponto._id)
		})
	}
}
