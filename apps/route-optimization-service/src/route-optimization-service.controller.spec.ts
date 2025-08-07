import { Test, TestingModule } from '@nestjs/testing'
import { RouteOptimizationServiceController } from './route-optimization-service.controller'
import { RouteOptimizationServiceService } from './route-optimization-service.service'
import { BuscarRotaRequest } from '@app/common/contracts/api-gateway.contract'
import { NotFoundException } from '@nestjs/common'

describe('RouteOptimizationServiceController', () => {
	let logSpy: jest.SpyInstance,
		errorSpy: jest.SpyInstance,
		warnSpy: jest.SpyInstance

	beforeAll(() => {
		logSpy = jest.spyOn(console, 'log').mockImplementation(() => {})
		errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {})
		warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {})
	})

	afterAll(() => {
		logSpy.mockRestore()
		errorSpy.mockRestore()
		warnSpy.mockRestore()
	})
	let controller: RouteOptimizationServiceController

	const mockService = {
		calcularMelhorRotaDeEntrega: jest.fn()
	}

	beforeEach(async () => {
		jest.clearAllMocks()
		const module: TestingModule = await Test.createTestingModule({
			controllers: [RouteOptimizationServiceController],
			providers: [
				{ provide: RouteOptimizationServiceService, useValue: mockService }
			]
		}).compile()
		controller = module.get(RouteOptimizationServiceController)
		// Suprime logs do Logger do controller
		jest.spyOn(controller['logger'], 'error').mockImplementation(() => {})
		jest.spyOn(controller['logger'], 'log').mockImplementation(() => {})
	})

	it('deve retornar rota otimizada com sucesso', async () => {
		const dto: BuscarRotaRequest = { pontosId: 'abc123' }
		const rota = {
			ordemRota: ['a', 'b', 'c'],
			distanciaTotal: 42
		}
		mockService.calcularMelhorRotaDeEntrega.mockResolvedValueOnce(rota)

		const result = await controller.otimizarRota(dto)
		expect(result).toEqual({
			pontosId: 'abc123',
			message: 'Rota de entrega encontrada com sucesso.',
			ordemRota: ['a', 'b', 'c'],
			distanciaTotal: 42
		})
		// Garante que o service foi chamado corretamente
		expect(mockService.calcularMelhorRotaDeEntrega).toHaveBeenCalledWith({
			pontosId: 'abc123'
		})
	})

	it('deve propagar erro do service', async () => {
		const dto: BuscarRotaRequest = { pontosId: 'naoexiste' }
		mockService.calcularMelhorRotaDeEntrega.mockRejectedValueOnce(
			new NotFoundException('Conjunto de pontos não encontrado.')
		)
		await expect(controller.otimizarRota(dto)).rejects.toThrow(
			NotFoundException
		)
	})
})
