import { Test, TestingModule } from '@nestjs/testing'
import { ApiGatewayController } from './api-gateway.controller'
import { POINTS_SERVICE } from './microservices.constants'
import { ClientProxy } from '@nestjs/microservices'
import { of, throwError } from 'rxjs'

describe('ApiGatewayController', () => {
	let controller: ApiGatewayController
	let mockClientProxy: Partial<ClientProxy>

	beforeEach(async () => {
		mockClientProxy = {
			send: jest.fn().mockReturnValue(of({ ponto: 'mock' }))
		}

		const module: TestingModule = await Test.createTestingModule({
			controllers: [ApiGatewayController],
			providers: [
				{
					provide: POINTS_SERVICE,
					useValue: mockClientProxy
				}
			]
		}).compile()

		controller = module.get<ApiGatewayController>(ApiGatewayController)
	})

	it('deve estar definido', () => {
		expect(controller).toBeDefined()
	})

	it('deve retornar ponto mockado ao chamar getPontoPorId', async () => {
		const result = await controller.getPontoPorId({ id: '123' })
		expect(result).toEqual({ ponto: 'mock' })
		expect(mockClientProxy.send).toHaveBeenCalledWith(
			{ cmd: 'get-ponto' },
			{ id: '123' }
		)
	})

	it('deve capturar erro ao buscar ponto por id inválido', async () => {
		mockClientProxy.send = jest
			.fn()
			.mockReturnValue(throwError(() => new Error('Erro simulado')))

		const module: TestingModule = await Test.createTestingModule({
			controllers: [ApiGatewayController],
			providers: [
				{
					provide: POINTS_SERVICE,
					useValue: mockClientProxy
				}
			]
		}).compile()

		const localController =
			module.get<ApiGatewayController>(ApiGatewayController)

		await expect(localController.getPontoPorId({ id: 'erro' })).rejects.toThrow(
			'Erro simulado'
		)
	})
})
