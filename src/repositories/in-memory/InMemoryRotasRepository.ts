import { IRota } from 'src/app/rotas/rotas.entity'
import type { IRotasRepository } from '../IRotasRepository'
import { Types } from 'mongoose'

export class InMemoryRotasRepository implements IRotasRepository {
	private rotas: IRota[] = []
	findById(id: string): Promise<IRota | null> {
		const rota = this.rotas.find((rota) => String(rota._id) === String(id))
		return Promise.resolve(rota || null)
	}
	findByPontosId(id: string): Promise<IRota | null> {
		const rota = this.rotas.find((rota) => String(rota.pontosId) === String(id))
		return Promise.resolve(rota || null)
	}
	create(rota: IRota): Promise<IRota> {
		rota._id = rota._id ? new Types.ObjectId(rota._id) : new Types.ObjectId()
		rota.pontosId = new Types.ObjectId(rota.pontosId)
		rota.ordemRota = rota.ordemRota.map((id) => new Types.ObjectId(id))
		this.rotas.push(rota)
		return Promise.resolve(rota)
	}
	deleteById(id: string): Promise<void> {
		const rotaIndex = this.rotas.findIndex(
			(rota) => String(rota._id) === String(id)
		)
		if (rotaIndex !== -1) {
			this.rotas.splice(rotaIndex, 1)
		}
		return Promise.resolve()
	}
	findHistorico(_options: {
		offset?: number
		limit?: number
		dataInicio?: Date
		dataFim?: Date
	}): Promise<IRota[]> {
		return Promise.resolve(this.rotas)
	}
}
