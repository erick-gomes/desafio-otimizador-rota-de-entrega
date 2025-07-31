import { Test, type TestingModule } from '@nestjs/testing'
import { PontosController } from './pontos.controller'
import { PontoService } from './pontos.service'

describe('PontosController (TCP)', () => {
	let controller: PontosController
	let pontoService: PontoService

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			controllers: [PontosController],
			providers: [
				{
					provide: PontoService,
					useValue: {
						lerPontos: jest.fn().mockResolvedValue({ id: '1', pontos: [] }),
						salvarPontos: jest.fn((data) => {
							// data pode ser um array (controller chama salvarPontos(array))
							const pontos = Array.isArray(data) ? data : data.pontos
							if (!Array.isArray(pontos) || pontos.length === 0) {
								return Promise.reject(new Error('Array vazio'))
							}
							if (
								pontos.some(
									(p) => typeof p.x !== 'number' || typeof p.y !== 'number'
								)
							) {
								return Promise.reject(new Error('Payload inválido'))
							}
							return Promise.resolve({ id: '1', ids: ['a', 'b'] })
						}),
						atualizarPontos: jest
							.fn()
							.mockResolvedValue({ id: '1', pontos: [] })
					}
				}
			]
		}).compile()

		controller = module.get<PontosController>(PontosController)
		pontoService = module.get<PontoService>(PontoService)
	})

	it('deve retornar pontos ao lerPontos', async () => {
		const result = await controller.lerPontos({
			id: '507f1f77bcf86cd799439011'
		})
		expect(result).toHaveProperty('pontos')
	})

	it('deve salvar pontos', async () => {
		const result = await controller.salvarPontos([
			{ x: 1, y: 2 },
			{ x: 3, y: 4 }
		])
		expect(result).toHaveProperty('id')
		expect(result).toHaveProperty('ids')
	})

	it('deve atualizar pontos', async () => {
		const validMongoId = '507f1f77bcf86cd799439011'
		const result = await controller.atualizarPontos({
			params: { id: validMongoId },
			body: [
				{ id: validMongoId, x: 2, y: 3 },
				{ id: validMongoId, x: 4, y: 5 }
			]
		})
		expect(result).toHaveProperty('id')
		expect(result).toHaveProperty('pontos')
	})

	it('deve lançar erro ao salvar array vazio', async () => {
		await expect(controller.salvarPontos([])).rejects.toThrow()
	})

	it('deve lançar erro ao salvar payload inválido', async () => {
		// x inválido (string)
		await expect(
			controller.salvarPontos([{ x: 'a', y: 2 } as any])
		).rejects.toThrow()
	})
})
