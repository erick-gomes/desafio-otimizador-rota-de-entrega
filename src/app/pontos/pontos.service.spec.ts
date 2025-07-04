import { Test, type TestingModule } from '@nestjs/testing'
import { PontoService } from './pontos.service'
import { InMemoryPontosRepository } from '../../repositories/in-memory/InMemoryPontosRepository'
import { InMemoryRotasRepository } from '../../repositories/in-memory/InMemoryRotasRepository'
import { PONTOS_REPOSITORY, ROTAS_REPOSITORY } from '../../repositories/tokens'

describe('PontosService', () => {
	let systemUnderTest: PontoService
	let pontosRepository: InMemoryPontosRepository
	let rotasRepository: InMemoryRotasRepository

	beforeEach(async () => {
		pontosRepository = new InMemoryPontosRepository()
		rotasRepository = new InMemoryRotasRepository()
		const module: TestingModule = await Test.createTestingModule({
			providers: [
				PontoService,
				{ provide: PONTOS_REPOSITORY, useValue: pontosRepository },
				{ provide: ROTAS_REPOSITORY, useValue: rotasRepository }
			]
		}).compile()
		systemUnderTest = module.get<PontoService>(PontoService)
	})

	it('deve ser possível salvar os pontos corretamente', async () => {
		const ponto1 = { x: 0, y: 0 }
		const ponto2 = { x: 3, y: 4 }
		const ponto3 = { x: 6, y: 8 }
		const conjuntoDePontos = await systemUnderTest.salvarPontos({
			pontos: [ponto1, ponto2, ponto3]
		})
		expect(conjuntoDePontos).toBeDefined()
		expect(conjuntoDePontos).toHaveProperty('id')
		expect(conjuntoDePontos).toHaveProperty('ids')
		expect(conjuntoDePontos.ids).toHaveLength(3)
	})

	it('deve ser possível retornar um conjunto de pontos', async () => {
		const ponto1 = { x: 0, y: 0 }
		const ponto2 = { x: 3, y: 4 }
		const ponto3 = { x: 6, y: 8 }
		const conjunto = await systemUnderTest.salvarPontos({
			pontos: [ponto1, ponto2, ponto3]
		})
		const resultado = await systemUnderTest.lerPontos({
			id: String(conjunto.id)
		})
		expect(resultado).toBeDefined()
		expect(resultado).toHaveProperty('id')
		expect(resultado).toHaveProperty('pontos')
		expect(resultado.pontos.length).toBe(3)
		resultado.pontos.forEach((p) => {
			expect(p).toHaveProperty('id')
			expect(p).toHaveProperty('x')
			expect(p).toHaveProperty('y')
		})
	})
})
