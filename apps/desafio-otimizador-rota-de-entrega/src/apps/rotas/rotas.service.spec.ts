import { Test, type TestingModule } from '@nestjs/testing'
import { RotaService } from './rotas.service'
import { InMemoryPontosRepository } from '../../repositories/in-memory/InMemoryPontosRepository'
import { InMemoryRotasRepository } from '../../repositories/in-memory/InMemoryRotasRepository'
import { PontoService } from '../pontos/pontos.service'
import { Ponto } from '../pontos/ponto.entity'
import { NestjsIntegrationPontosRepository } from '@single-repo/src/repositories/IPontosRepository'
import { NestjsIntegrationRotasRepository } from '@single-repo/src/repositories/IRotasRepository'

describe('RotasService', () => {
	let systemUnderTest: RotaService
	let pontosRepository: InMemoryPontosRepository
	let rotasRepository: InMemoryRotasRepository
	let pontoService: PontoService

	beforeEach(async () => {
		pontosRepository = new InMemoryPontosRepository()
		rotasRepository = new InMemoryRotasRepository()
		const module: TestingModule = await Test.createTestingModule({
			providers: [
				RotaService,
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
		systemUnderTest = module.get<RotaService>(RotaService)
		pontoService = module.get<PontoService>(PontoService)
	})

	it('deve ser possível calcular a distância entre dois pontos', () => {
		const ponto1 = Ponto.create({ x: 0, y: 0 })
		const ponto2 = Ponto.create({ x: 3, y: 4 })
		const resultado = systemUnderTest.calcularDistancia({
			primeiroPontoDeEntrega: ponto1,
			segundoPontoDeEntrega: ponto2
		})
		expect(resultado.distancia).toBe(5)
	})

	it('deve ser possível calcular a melhor rota de entrega', async () => {
		const ponto1 = { x: 0, y: 0 }
		const ponto2 = { x: 3, y: 4 }
		const ponto3 = { x: 6, y: 8 }
		const conjunto = await pontoService.salvarPontos({
			pontos: [ponto1, ponto2, ponto3]
		})
		const resultado = await systemUnderTest.calcularMelhorRotaDeEntrega({
			pontosId: String(conjunto.id)
		})
		expect(resultado).toHaveProperty('ordemRota')
		expect(resultado).toHaveProperty('distanciaTotal')
		expect(resultado.ordemRota.length).toBe(3)
	})

	it('deve lançar erro ao calcular melhor rota para pontos inexistentes', async () => {
		await expect(
			systemUnderTest.calcularMelhorRotaDeEntrega({ pontosId: 'id-invalido' })
		).rejects.toThrow()
	})

	it('deve ser possível deletar uma rota', async () => {
		const ponto1 = { x: 0, y: 0 }
		const ponto2 = { x: 3, y: 4 }
		const conjunto = await pontoService.salvarPontos({
			pontos: [ponto1, ponto2]
		})
		const resultado = await systemUnderTest.calcularMelhorRotaDeEntrega({
			pontosId: String(conjunto.id)
		})
		await expect(
			systemUnderTest.deletarRota({ id: resultado.id })
		).resolves.not.toThrow()
	})
})
