import { Pontos } from '@single-repo/src/apps/pontos/pontos.entity'
import type { IPontosRepository } from '../IPontosRepository'
import { Types } from 'mongoose'
import { Ponto } from '@single-repo/src/apps/pontos/ponto.entity'

export class InMemoryPontosRepository implements IPontosRepository {
	private pontos: Pontos[] = []

	findById(id: string) {
		const ponto = this.pontos.find((p) => p.id.toString() === id)
		return Promise.resolve(ponto || null)
	}
	create(data: Pontos) {
		const _id = data.id
			? new Types.ObjectId(data.id.toString())
			: new Types.ObjectId()
		const pontos = data.pontos.map((p) => ({
			id: new Types.ObjectId(p.id.toString()),
			x: p.x,
			y: p.y
		}))
		const pontosEntity = Pontos.create({
			pontos: pontos.map((p) => Ponto.create(p))
		})
		this.pontos.push(pontosEntity)
		return Promise.resolve(pontosEntity)
	}
	update(id: string, data: Pontos) {
		const index = this.pontos.findIndex((p) => p.id.toString() === id)
		if (index === -1) {
			return Promise.resolve(null)
		}
		const _id = new Types.ObjectId(id)
		const pontos = data.pontos.map((p) => ({
			id: new Types.ObjectId(p.id.toString()),
			x: p.x,
			y: p.y
		}))
		const pontosEntity = Pontos.create({
			pontos: pontos.map((p) => Ponto.create(p))
		})
		this.pontos[index] = pontosEntity
		return Promise.resolve(pontosEntity)
	}
}
