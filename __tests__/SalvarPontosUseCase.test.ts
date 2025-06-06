import { Types } from 'mongoose'
import { SalvarPontosUseCase } from '../src/useCases/SalvarPontosUseCase'
import { InMemoryRotasRepository } from '../src/repositories/in-memory/InMemoryRotasRepository'
import { InMemoryPontosRepository } from '../src/repositories/in-memory/InMemoryPontosRepository'

describe('SalvarPontosUseCase', () => {
	let rotasRepository: InMemoryRotasRepository
	let pontosRepository: InMemoryPontosRepository
	let systemUnderTest: SalvarPontosUseCase

	beforeEach(() => {
		rotasRepository = new InMemoryRotasRepository()
		pontosRepository = new InMemoryPontosRepository()
		systemUnderTest = new SalvarPontosUseCase(
			pontosRepository,
			rotasRepository,
		)
	})

	it('deve salvar os pontos corretamente', async () => {
		const ponto1Id = new Types.ObjectId()
		const ponto2Id = new Types.ObjectId()
		const ponto3Id = new Types.ObjectId()

		const ponto1 = {
			_id: ponto1Id,
			x: 0,
			y: 0,
		}
		const ponto2 = {
			_id: ponto2Id,
			x: 3,
			y: 4,
		}
		const ponto3 = {
			_id: ponto3Id,
			x: 6,
			y: 8,
		}
		const rota = await systemUnderTest.execute({
			pontos: [ponto1, ponto2, ponto3],
		})
		expect(rota).toBeDefined()
		expect(rota).toHaveProperty('id')
		expect(rota.id).toBeDefined()
		expect(rota.ids).toBeDefined()
		expect(rota.ids).toHaveLength(3)
		expect(rota.ids).toContain(ponto1Id)
		expect(rota.ids).toContain(ponto2Id)
		expect(rota.ids).toContain(ponto3Id)
	})
})
