import { Rota } from '@single-repo/src/apps/rotas/rota.entity'
import type { IRotasRepository } from '../IRotasRepository'
import { Types } from 'mongoose'

export class InMemoryRotasRepository implements IRotasRepository {
	private rotas: Rota[] = []
	findById(id: string) {
		const rota = this.rotas.find((rota) => rota.id.toString() === id)
		return Promise.resolve(rota || null)
	}
	findByPontosId(id: string) {
		const rota = this.rotas.find((rota) => rota.pontosId.toString() === id)
		return Promise.resolve(rota || null)
	}
	create(rota: Rota) {
		this.rotas.push(rota)
		return Promise.resolve(rota)
	}
	deleteById(id: string) {
		const rotaIndex = this.rotas.findIndex((rota) => rota.id.toString() === id)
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
	}) {
		return Promise.resolve(this.rotas)
	}
}
