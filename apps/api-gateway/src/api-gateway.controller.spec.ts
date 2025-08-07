import { Test, TestingModule } from '@nestjs/testing'
import { ApiGatewayController } from './api-gateway.controller'
import {
	POINTS_SERVICE,
	ROUTE_OPTIMIZATION_SERVICE
} from './microservices.constants'
import { ClientProxy } from '@nestjs/microservices'
import { of, throwError } from 'rxjs'
import {
	NotFoundException,
	BadRequestException,
	ConflictException,
	UnauthorizedException,
	Logger
} from '@nestjs/common'
import { TokenService } from './token/token.service'
import { JwtAuthGuard } from './token/jwt-auth.guard'

// Suprime logs de erro do Logger (estático e instância) e console.error durante os testes
beforeAll(() => {
	jest.spyOn(Logger, 'error').mockImplementation(() => {})
	jest.spyOn(Logger.prototype, 'error').mockImplementation(() => {})
	jest.spyOn(console, 'error').mockImplementation(() => {})
})

afterAll(() => {
	jest.restoreAllMocks()
})

describe('ApiGatewayController', () => {
	let controller: ApiGatewayController
	let mockPointsClient: Partial<ClientProxy>
	let mockRouteClient: Partial<ClientProxy>
	let mockTokenService: Partial<TokenService>

	beforeEach(async () => {
		mockPointsClient = { send: jest.fn() }
		mockRouteClient = { send: jest.fn() }
		mockTokenService = {
			login: jest.fn(async (body) => {
				if (body.username === 'admin' && body.password === 'admin') {
					return Promise.resolve({ access_token: 'fake-jwt-token' })
				}
				throw new UnauthorizedException('Credenciais inválidas.')
			})
		}

		const module: TestingModule = await Test.createTestingModule({
			controllers: [ApiGatewayController],
			providers: [
				{ provide: POINTS_SERVICE, useValue: mockPointsClient },
				{ provide: ROUTE_OPTIMIZATION_SERVICE, useValue: mockRouteClient },
				{ provide: TokenService, useValue: mockTokenService }
			]
		})
			.overrideGuard(JwtAuthGuard)
			.useValue({ canActivate: jest.fn(() => true) })
			.compile()

		controller = module.get<ApiGatewayController>(ApiGatewayController)
	})

	it('deve estar definido', () => {
		expect(controller).toBeDefined()
	})

	it('login: deve autenticar com sucesso', async () => {
		const result = await controller.login({
			username: 'admin',
			password: 'admin'
		})
		expect(result).toEqual({ access_token: 'fake-jwt-token' })
		expect(mockTokenService.login).toHaveBeenCalledWith({
			username: 'admin',
			password: 'admin'
		})
	})

	it('login: deve lançar UnauthorizedException para credenciais inválidas', async () => {
		await expect(
			controller.login({ username: 'foo', password: 'bar' })
		).rejects.toThrow(UnauthorizedException)
	})

	it('deve retornar conjunto de pontos ao chamar getPontoPorId', async () => {
		const pontosResponse = {
			id: '507f1f77bcf86cd799439011',
			pontos: [
				{ id: '507f1f77bcf86cd799439012', x: 1, y: 2 },
				{ id: '507f1f77bcf86cd799439013', x: 3, y: 4 }
			]
		}
		;(mockPointsClient.send as jest.Mock).mockReturnValueOnce(
			of(pontosResponse)
		)

		const result = await controller.getPontoPorId({
			id: '507f1f77bcf86cd799439011'
		})
		expect(result).toEqual(pontosResponse)
		expect(mockPointsClient.send).toHaveBeenCalledWith(
			{ cmd: 'ler-pontos' },
			{ id: '507f1f77bcf86cd799439011' }
		)
	})

	it('deve lançar NotFoundException se pontos não encontrados', async () => {
		const pontosResponse = { id: '507f1f77bcf86cd799439011', pontos: [] }
		;(mockPointsClient.send as jest.Mock).mockReturnValueOnce(
			of(pontosResponse)
		)

		await expect(
			controller.getPontoPorId({ id: '507f1f77bcf86cd799439011' })
		).rejects.toThrow(NotFoundException)
	})

	it('deve lançar BadRequestException em erro inesperado', async () => {
		;(mockPointsClient.send as jest.Mock).mockReturnValueOnce(
			throwError(() => new Error('Erro simulado'))
		)
		await expect(controller.getPontoPorId({ id: 'erro' })).rejects.toThrow(
			BadRequestException
		)
	})

	it('deve salvar pontos com sucesso', async () => {
		const pontosPayload = [
			{ x: 1, y: 2 },
			{ x: 3, y: 4 }
		]
		const pontosResponse = {
			id: '507f1f77bcf86cd799439011',
			ids: ['507f1f77bcf86cd799439012', '507f1f77bcf86cd799439013'],
			message: 'Pontos cadastrados com sucesso.'
		}
		;(mockPointsClient.send as jest.Mock).mockReturnValueOnce(
			of(pontosResponse)
		)

		const result = await controller.salvarPontos(pontosPayload)
		expect(result).toEqual(pontosResponse)
		expect(mockPointsClient.send).toHaveBeenCalledWith(
			{ cmd: 'salvar-pontos' },
			{ pontos: pontosPayload }
		)
	})

	it('deve lançar ConflictException ao salvar pontos com erro', async () => {
		;(mockPointsClient.send as jest.Mock).mockReturnValueOnce(
			throwError(() => new Error('Erro simulado'))
		)
		await expect(controller.salvarPontos([{ x: 1, y: 2 }])).rejects.toThrow(
			ConflictException
		)
	})

	it('deve calcular rota otimizada com sucesso', async () => {
		const rotaResponse = {
			pontosId: '507f1f77bcf86cd799439011',
			ordemRota: ['507f1f77bcf86cd799439012', '507f1f77bcf86cd799439013'],
			distanciaTotal: 42.0,
			message: 'Rota calculada com sucesso.'
		}
		;(mockRouteClient.send as jest.Mock).mockReturnValueOnce(of(rotaResponse))

		const result = await controller.calcularRota({
			pontosId: '507f1f77bcf86cd799439011'
		})
		expect(result).toEqual(rotaResponse)
		expect(mockRouteClient.send).toHaveBeenCalledWith(
			{ cmd: 'otimizar-rota' },
			{ pontosId: '507f1f77bcf86cd799439011' }
		)
	})

	it('deve lançar NotFoundException se rota não encontrada', async () => {
		const rotaResponse = {
			pontosId: '507f1f77bcf86cd799439011',
			ordemRota: [],
			distanciaTotal: 0
		}
		;(mockRouteClient.send as jest.Mock).mockReturnValueOnce(of(rotaResponse))

		await expect(
			controller.calcularRota({ pontosId: '507f1f77bcf86cd799439011' })
		).rejects.toThrow(NotFoundException)
	})

	it('deve lançar BadRequestException em erro inesperado ao calcular rota', async () => {
		;(mockRouteClient.send as jest.Mock).mockReturnValueOnce(
			throwError(() => new Error('Erro simulado'))
		)
		await expect(
			controller.calcularRota({ pontosId: '507f1f77bcf86cd799439011' })
		).rejects.toThrow(BadRequestException)
	})
})
