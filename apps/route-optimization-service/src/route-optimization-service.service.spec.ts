import { Test, TestingModule } from '@nestjs/testing'
import { RouteOptimizationServiceService } from './route-optimization-service.service'
import { NotFoundException } from '@nestjs/common'
import { NestjsIntegrationRotasRepository } from './repositories/IRotasRepository'
import { SERVICE_POINTS_SERVICE } from './microservice.provider'
import { of } from 'rxjs'

import { Ponto } from '@app/common/entities/ponto.entity'
import { Rota } from '@app/common/entities/rota.entity'
import { UniqueEntityID } from '@app/common/core/UniqueEntityId'

const mockRotaRepository = {
	findByPontosId: jest.fn(),
	create: jest.fn()
}
const mockClientPontosService = {
	send: jest.fn()
}

describe('RouteOptimizationServiceService', () => {
	let service: RouteOptimizationServiceService

	beforeEach(async () => {
		jest.clearAllMocks()
		const module: TestingModule = await Test.createTestingModule({
			providers: [
				RouteOptimizationServiceService,
				{
					provide: NestjsIntegrationRotasRepository,
					useValue: mockRotaRepository
				},
				{ provide: SERVICE_POINTS_SERVICE, useValue: mockClientPontosService }
			]
		}).compile()
		service = module.get(RouteOptimizationServiceService)
	})

	it('calcularDistancia retorna distância euclidiana correta', () => {
		const pontoA = Ponto.create({ x: 0, y: 0 }, new UniqueEntityID('1'))
		const pontoB = Ponto.create({ x: 3, y: 4 }, new UniqueEntityID('2'))
		const { distancia } = service.calcularDistancia({
			primeiroPontoDeEntrega: pontoA,
			segundoPontoDeEntrega: pontoB
		})
		expect(distancia).toBe(5)
	})

	it('calcularMelhorRotaDeEntrega retorna rota existente se já houver', async () => {
		const pontosId = 'abc123'
		const pontos = [
			Ponto.create({ x: 0, y: 0 }, new UniqueEntityID('a')),
			Ponto.create({ x: 1, y: 1 }, new UniqueEntityID('b')),
			Ponto.create({ x: 2, y: 2 }, new UniqueEntityID('c'))
		]
		const rotaExistente = Rota.create(
			{
				pontosId,
				ordemRota: ['a', 'b', 'c'],
				distanciaTotal: 10
			},
			new UniqueEntityID('rota1')
		)
		mockClientPontosService.send.mockReturnValueOnce(
			of({ id: pontosId, pontos })
		)
		mockRotaRepository.findByPontosId.mockResolvedValueOnce(rotaExistente)

		const result = await service.calcularMelhorRotaDeEntrega({ pontosId })
		expect(result).toEqual({
			id: 'rota1',
			ordemRota: ['a', 'b', 'c'],
			distanciaTotal: 10
		})
	})

	it('calcularMelhorRotaDeEntrega lança NotFoundException se pontos não encontrados', async () => {
		mockClientPontosService.send.mockReturnValueOnce(of(null))
		await expect(
			service.calcularMelhorRotaDeEntrega({ pontosId: 'naoexiste' })
		).rejects.toThrow(NotFoundException)
	})

	it('calcularMelhorRotaDeEntrega calcula e salva nova rota se não existir', async () => {
		const pontosId = 'xyz789'
		const pontos = [
			Ponto.create({ x: 0, y: 0 }, new UniqueEntityID('1')),
			Ponto.create({ x: 3, y: 4 }, new UniqueEntityID('2')),
			Ponto.create({ x: 6, y: 8 }, new UniqueEntityID('3'))
		]
		mockClientPontosService.send.mockReturnValueOnce(
			of({ id: pontosId, pontos })
		)
		mockRotaRepository.findByPontosId.mockResolvedValueOnce(null)
		mockRotaRepository.create.mockImplementation(function (rota) {
			return Rota.create(
				{
					pontosId,
					ordemRota: Array.isArray(
						(
							rota as {
								ordemRota: (string | { toString(): string })[]
								distanciaTotal: number
							}
						).ordemRota
					)
						? (
								rota as {
									ordemRota: (string | { toString(): string })[]
									distanciaTotal: number
								}
							).ordemRota.map((id) =>
								typeof id === 'string' ? id : id.toString()
							)
						: [],
					distanciaTotal: (rota as { distanciaTotal: number }).distanciaTotal
				},
				new UniqueEntityID('rotaNova')
			)
		})

		const result = await service.calcularMelhorRotaDeEntrega({ pontosId })
		expect(result).toHaveProperty('id', 'rotaNova')
		expect(result).toHaveProperty('ordemRota')
		expect(result).toHaveProperty('distanciaTotal')
		expect(Array.isArray(result.ordemRota)).toBe(true)
		expect(typeof result.distanciaTotal).toBe('number')
	})
})
