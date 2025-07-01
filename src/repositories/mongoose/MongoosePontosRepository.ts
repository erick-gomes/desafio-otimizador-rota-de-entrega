import { Ponto } from 'src/app/pontos/pontos.entity'
import type { IPontosRepository } from '../IPontosRepository'
import { InjectModel } from '@nestjs/mongoose'
import { Model } from 'mongoose'
import { Injectable } from '@nestjs/common'

@Injectable()
export class MongoosePontosRepository implements IPontosRepository {
	constructor(@InjectModel(Ponto.name) private pontoModel: Model<Ponto>) {}
	findById(id: string) {
		return this.pontoModel.findOne({ _id: id })
	}
	createMany(pontos: Ponto[]) {
		return this.pontoModel.insertMany(pontos)
	}
}
