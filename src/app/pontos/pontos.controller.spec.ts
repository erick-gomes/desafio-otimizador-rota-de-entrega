import { Test, type TestingModule } from '@nestjs/testing'
import { INestApplication, ValidationPipe } from '@nestjs/common'
import * as request from 'supertest'
import { PontosController } from './pontos.controller'
import { PontoService } from './pontos.service'
import { JwtAuthGuard } from '../token/jwt-auth.guard'

describe('PontosController (integration)', () => {
	let app: INestApplication

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			controllers: [PontosController],
			providers: [
				{
					provide: PontoService,
					useValue: {
						lerPontos: jest.fn().mockResolvedValue({ id: '1', pontos: [] }),
						salvarPontos: jest
							.fn()
							.mockResolvedValue({ id: '1', ids: ['a', 'b'] }),
						atualizarPontos: jest
							.fn()
							.mockResolvedValue({ id: '1', pontos: [] })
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
	})

	afterEach(async () => {
		await app.close()
	})

	it('GET /pontos/:id deve retornar pontos', async () => {
		const validMongoId = '507f1f77bcf86cd799439011'
		await request(app.getHttpServer())
			.get(`/pontos/${validMongoId}`)
			.expect(200)
			.expect((res) => {
				expect(res.body).toHaveProperty('pontos')
			})
	})

	it('POST /pontos deve salvar pontos', async () => {
		await request(app.getHttpServer())
			.post('/pontos')
			.send([
				{ x: 1, y: 2 },
				{ x: 3, y: 4 }
			])
			.expect(201)
			.expect((res) => {
				expect(res.body).toHaveProperty('id')
				expect(res.body).toHaveProperty('ids')
			})
	})

	it('PATCH /pontos/:id deve atualizar pontos', async () => {
		const validMongoId = '507f1f77bcf86cd799439011'
		await request(app.getHttpServer())
			.patch(`/pontos/${validMongoId}`)
			.send([
				{ id: validMongoId, x: 2, y: 3 },
				{ id: validMongoId, x: 4, y: 5 }
			])
			.expect(200)
			.expect((res) => {
				expect(res.body).toHaveProperty('id')
				expect(res.body).toHaveProperty('pontos')
			})
	})

	it('GET /pontos/:id deve retornar 400 para id inválido', async () => {
		await request(app.getHttpServer()).get('/pontos/id-invalido').expect(400)
	})

	it('POST /pontos deve retornar 400 para array vazio', async () => {
		await request(app.getHttpServer()).post('/pontos').send([]).expect(400)
	})

	it('POST /pontos deve retornar 400 para payload inválido', async () => {
		await request(app.getHttpServer())
			.post('/pontos')
			.send([{ x: 'a', y: 2 }])
			.expect(400)
	})
})
