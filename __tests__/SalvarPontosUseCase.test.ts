import { Types } from 'mongoose'
import { PontoService } from '../src/app/pontos/pontos.service'
import { InMemoryRotasRepository } from '../src/repositories/in-memory/InMemoryRotasRepository'
import { InMemoryPontosRepository } from '../src/repositories/in-memory/InMemoryPontosRepository'

describe('SalvarPontosUseCase', () => {
	let rotasRepository: InMemoryRotasRepository
	let pontosRepository: InMemoryPontosRepository
	let systemUnderTest: PontoService

	beforeEach(() => {
		rotasRepository = new InMemoryRotasRepository()
		pontosRepository = new InMemoryPontosRepository()
		systemUnderTest = new PontoService(pontosRepository, rotasRepository)
	})

	it('deve salvar os pontos corretamente', async () => {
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
		const conjuntoDePontos = await systemUnderTest.salvarPontos({
			pontos: [ponto1, ponto2, ponto3]
		})

		expect(conjuntoDePontos).toBeDefined()
		expect(conjuntoDePontos).toHaveProperty('id')
		expect(conjuntoDePontos.id).toBeDefined()
		expect(conjuntoDePontos.ids).toBeDefined()
		expect(conjuntoDePontos.ids).toHaveLength(3)
		expect(conjuntoDePontos.ids).toContain(ponto1Id)
		expect(conjuntoDePontos.ids).toContain(ponto2Id)
		expect(conjuntoDePontos.ids).toContain(ponto3Id)
	})
})
