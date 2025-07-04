import { Types } from 'mongoose'
import { InMemoryPontosRepository } from '../src/repositories/in-memory/InMemoryPontosRepository'
import { InMemoryRotasRepository } from '../src/repositories/in-memory/InMemoryRotasRepository'
import { PontoService } from '../src/app/pontos/pontos.service'

describe('LerPontoUseCase', () => {
	let pontosRepository: InMemoryPontosRepository
	let rotasRepository: InMemoryRotasRepository
	let systemUnderTest: PontoService

	beforeEach(() => {
		pontosRepository = new InMemoryPontosRepository()
		rotasRepository = new InMemoryRotasRepository()
		systemUnderTest = new PontoService(pontosRepository, rotasRepository)
	})

	it('deve ser possível retornar um ponto', async () => {
		const ponto1Id = new Types.ObjectId()
		const ponto2Id = new Types.ObjectId()
		const ponto3Id = new Types.ObjectId()

		const ponto1 = {
			_id: ponto1Id,
			x: 0,
			y: 0
		}
		const ponto2 = {
			_id: ponto2Id,
			x: 3,
			y: 4
		}
		const ponto3 = {
			_id: ponto3Id,
			x: 6,
			y: 8
		}
		await systemUnderTest.salvarPontos({
			pontos: [ponto1, ponto2, ponto3]
		})
		const pontoLido = await systemUnderTest.lerPontos({
			id: ponto2Id.toString()
		})
		expect(pontoLido).toBeDefined()
		expect(pontoLido).toHaveProperty('id')
		expect(pontoLido.id).toBeDefined()
		expect(pontoLido.pontos).toBeDefined()
		expect(pontoLido.pontos[0].id).toBeDefined()
		expect(pontoLido.pontos[0].x).toBeDefined()
		expect(pontoLido.pontos[0].y).toBeDefined()
		expect(pontoLido.pontos[0].id).toBe(ponto2Id)
		expect(pontoLido.pontos[0].x).toBe(ponto2.x)
		expect(pontoLido.pontos[0].y).toBe(ponto2.y)
	})
})
