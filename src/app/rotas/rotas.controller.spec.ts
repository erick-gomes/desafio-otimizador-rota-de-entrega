import { Test, type TestingModule } from '@nestjs/testing'
import { INestApplication, ValidationPipe } from '@nestjs/common'
import * as request from 'supertest'
import { RotaController } from './rotas.controller'
import { RotaService } from './rotas.service'
import { JwtAuthGuard } from '../token/jwt-auth.guard'

describe('RotasController (integration)', () => {
	let app: INestApplication
	let rotaService: RotaService

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			controllers: [RotaController],
			providers: [
				{
					provide: RotaService,
					useValue: {
						getHistoricoRotas: jest.fn().mockResolvedValue([]),
						calcularMelhorRotaDeEntrega: jest
							.fn()
							.mockResolvedValue({ id: '1', ordemRota: [], distanciaTotal: 0 })
					}
				}
			]
		})
			.overrideGuard(JwtAuthGuard)
			.useValue({ canActivate: jest.fn(() => true) })
			.compile()

		app = module.createNestApplication()
		app.useGlobalPipes(new ValidationPipe())
		await app.init()
		rotaService = module.get<RotaService>(RotaService)
	})

	afterEach(async () => {
		await app.close()
	})

	it('GET /rotas/historico deve retornar histórico de rotas', async () => {
		await request(app.getHttpServer())
			.get('/rotas/historico')
			.expect(200)
			.expect((res) => {
				expect(Array.isArray(res.body)).toBe(true)
			})
	})

	it('GET /rota/:pontosId deve retornar melhor rota', async () => {
		const validMongoId = '507f1f77bcf86cd799439011'
		await request(app.getHttpServer())
			.get(`/rota/${validMongoId}`)
			.expect(200)
			.expect((res) => {
				expect(res.body).toHaveProperty('id')
				expect(res.body).toHaveProperty('ordemRota')
				expect(res.body).toHaveProperty('distanciaTotal')
			})
	})

	it('DELETE /rota/:id deve deletar uma rota', async () => {
		rotaService.deletarRota = jest.fn().mockResolvedValue(undefined)
		const validMongoId = '507f1f77bcf86cd799439011'
		await request(app.getHttpServer())
			.delete(`/rota/${validMongoId}`)
			.expect(204)
		expect(rotaService.deletarRota).toHaveBeenCalledWith({ id: validMongoId })
	})

	it('GET /rota/:pontosId deve retornar erro se rota não existir', async () => {
		rotaService.calcularMelhorRotaDeEntrega = jest
			.fn()
			.mockRejectedValue(new Error('Rota não encontrada'))
		const validMongoId = '507f1f77bcf86cd799439011'
		await request(app.getHttpServer()).get(`/rota/${validMongoId}`).expect(500)
	})
})
