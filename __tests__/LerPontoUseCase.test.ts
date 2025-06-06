import { Types } from 'mongoose'
import { InMemoryPontosRepository } from '../src/repositories/in-memory/InMemoryPontosRepository'
import { InMemoryRotasRepository } from '../src/repositories/in-memory/InMemoryRotasRepository'
import { LerPontoUseCase } from '../src/useCases/LerPontoUseCase'
import { SalvarPontosUseCase } from '../src/useCases/SalvarPontosUseCase'

describe('LerPontoUseCase', () => {
	let pontosRepository: InMemoryPontosRepository
	let rotasRepository: InMemoryRotasRepository
	let salvarPontosUseCase: SalvarPontosUseCase
	let systemUnderTest: LerPontoUseCase

	beforeEach(() => {
		pontosRepository = new InMemoryPontosRepository()
		rotasRepository = new InMemoryRotasRepository()
		salvarPontosUseCase = new SalvarPontosUseCase(
			pontosRepository,
			rotasRepository,
		)
		systemUnderTest = new LerPontoUseCase(pontosRepository)
	})

	it('deve ser possível retornar um ponto', async () => {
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
		await salvarPontosUseCase.execute({
			pontos: [ponto1, ponto2, ponto3],
		})
		const pontoLido = await systemUnderTest.execute({
			id: ponto2Id.toString(),
		})
		expect(pontoLido).toBeDefined()
		expect(pontoLido).toHaveProperty('id')
		expect(pontoLido.id).toBeDefined()
		expect(pontoLido.x).toBeDefined()
		expect(pontoLido.y).toBeDefined()
		expect(pontoLido.id).toBe(ponto2Id)
		expect(pontoLido.x).toBe(ponto2.x)
		expect(pontoLido.y).toBe(ponto2.y)
	})
})
