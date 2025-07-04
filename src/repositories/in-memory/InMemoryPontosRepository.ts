import { IPontos } from 'src/app/pontos/pontos.entity'
import type { IPontosRepository } from '../IPontosRepository'
import { Types } from 'mongoose'

export class InMemoryPontosRepository implements IPontosRepository {
	private pontos: IPontos[] = []

	findById(id: string): Promise<IPontos | null> {
		const ponto = this.pontos.find((p) => String(p._id) === String(id))
		return Promise.resolve(ponto || null)
	}
	create(data: IPontos): Promise<IPontos> {
		const _id = data._id ? new Types.ObjectId(data._id) : new Types.ObjectId()
		const pontos = data.pontos.map((p) => ({
			id: new Types.ObjectId(p.id),
			x: p.x,
			y: p.y
		}))
		const pontoObj = { _id, pontos }
		this.pontos.push(pontoObj)
		return Promise.resolve(pontoObj)
	}
	update(id: string, data: Partial<IPontos>): Promise<IPontos | null> {
		const pontoIndex = this.pontos.findIndex(
			(p) => String(p._id) === String(id)
		)
		if (pontoIndex === -1) {
			return Promise.resolve(null)
		}
		const updatedPonto = { ...this.pontos[pontoIndex], ...data }
		this.pontos[pontoIndex] = updatedPonto
		return Promise.resolve(updatedPonto)
	}
}
