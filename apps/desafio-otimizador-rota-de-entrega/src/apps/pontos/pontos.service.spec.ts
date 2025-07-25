import { Test, type TestingModule } from '@nestjs/testing'
import { PontoService } from './pontos.service'
import { InMemoryPontosRepository } from '../../repositories/in-memory/InMemoryPontosRepository'
import { InMemoryRotasRepository } from '../../repositories/in-memory/InMemoryRotasRepository'
import { NestjsIntegrationPontosRepository } from '@single-repo/src/repositories/IPontosRepository'
import { NestjsIntegrationRotasRepository } from '@single-repo/src/repositories/IRotasRepository'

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
				{
					provide: NestjsIntegrationPontosRepository,
					useValue: pontosRepository
				},
				{
					provide: NestjsIntegrationRotasRepository,
					useValue: rotasRepository
				}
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

	it('deve ser possível atualizar pontos', async () => {
		const ponto1 = { x: 0, y: 0 }
		const ponto2 = { x: 3, y: 4 }
		const conjunto = await systemUnderTest.salvarPontos({
			pontos: [ponto1, ponto2]
		})
		const id = String(conjunto.id)
		const patch = [
			{ id: String(conjunto.ids[0]), x: 10, y: 20 },
			{ id: String(conjunto.ids[1]), x: 30, y: 40 }
		]
		const atualizado = await systemUnderTest.atualizarPontos({
			id,
			pontos: patch
		})
		expect(atualizado).toBeDefined()
		expect(atualizado.pontos[0].x).toBe(10)
		expect(atualizado.pontos[1].y).toBe(40)
	})

	it('deve lançar erro ao buscar pontos inexistentes', async () => {
		await expect(
			systemUnderTest.lerPontos({ id: 'id-invalido' })
		).rejects.toThrow('Pontos de entrega não encontrado.')
	})
})
