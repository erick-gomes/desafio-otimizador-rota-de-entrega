import { Test, type TestingModule } from '@nestjs/testing'
import { PontoService } from './pontos.service'
import { InMemoryPontosRepository } from '../repositories/in-memory/InMemoryPontosRepository'
import { NestjsIntegrationPontosRepository } from '../repositories/IPontosRepository'
import {
	SalvarPontosPayload,
	SalvarPontosResponse,
	LerPontosPayload,
	LerPontosResponse,
	AtualizarPontosPayload,
	AtualizarPontosResponse
} from '@app/common/contracts/points.contract'

describe('PontosService', () => {
	let systemUnderTest: PontoService
	let pontosRepository: InMemoryPontosRepository

	beforeEach(async () => {
		pontosRepository = new InMemoryPontosRepository()
		const module: TestingModule = await Test.createTestingModule({
			providers: [
				PontoService,
				{
					provide: NestjsIntegrationPontosRepository,
					useValue: pontosRepository
				}
			]
		}).compile()
		systemUnderTest = module.get<PontoService>(PontoService)
	})

	it('deve ser possível salvar os pontos corretamente', async () => {
		const ponto1: SalvarPontosPayload['pontos'][0] = { x: 0, y: 0 }
		const ponto2: SalvarPontosPayload['pontos'][0] = { x: 3, y: 4 }
		const ponto3: SalvarPontosPayload['pontos'][0] = { x: 6, y: 8 }
		const conjuntoDePontos: SalvarPontosResponse =
			await systemUnderTest.salvarPontos({
				pontos: [ponto1, ponto2, ponto3]
			})
		expect(conjuntoDePontos).toBeDefined()
		expect(conjuntoDePontos).toHaveProperty('id')
		expect(conjuntoDePontos).toHaveProperty('ids')
		expect(conjuntoDePontos.ids).toHaveLength(3)
	})

	it('deve ser possível retornar um conjunto de pontos', async () => {
		const ponto1: SalvarPontosPayload['pontos'][0] = { x: 0, y: 0 }
		const ponto2: SalvarPontosPayload['pontos'][0] = { x: 3, y: 4 }
		const ponto3: SalvarPontosPayload['pontos'][0] = { x: 6, y: 8 }
		const conjunto = await systemUnderTest.salvarPontos({
			pontos: [ponto1, ponto2, ponto3]
		})
		const resultado: LerPontosResponse = await systemUnderTest.lerPontos({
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
		const ponto1: SalvarPontosPayload['pontos'][0] = { x: 0, y: 0 }
		const ponto2: SalvarPontosPayload['pontos'][0] = { x: 3, y: 4 }
		const conjunto = await systemUnderTest.salvarPontos({
			pontos: [ponto1, ponto2]
		})
		const id = String(conjunto.id)
		const patch: AtualizarPontosPayload['pontos'] = [
			{ id: String(conjunto.ids[0]), x: 10, y: 20 },
			{ id: String(conjunto.ids[1]), x: 30, y: 40 }
		]
		const atualizado: AtualizarPontosResponse =
			await systemUnderTest.atualizarPontos({
				id,
				pontos: patch
			})
		expect(atualizado).toBeDefined()
		expect(atualizado.pontos[0].x).toBe(10)
		expect(atualizado.pontos[1].y).toBe(40)
	})

	it('deve lançar erro ao buscar pontos inexistentes', async () => {
		const payload: LerPontosPayload = { id: 'id-invalido' }
		await expect(systemUnderTest.lerPontos(payload)).rejects.toThrow(
			'Pontos de entrega não encontrado.'
		)
	})
})
