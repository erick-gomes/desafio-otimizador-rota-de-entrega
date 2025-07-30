import { Test, TestingModule } from '@nestjs/testing'
import { TokenController } from './token.controller'
import { JwtAuthService } from './jwt-auth.service'
import { JwtService } from '@nestjs/jwt'
import * as request from 'supertest'
import { INestApplication } from '@nestjs/common'

describe('TokenController (integration)', () => {
	let app: INestApplication

	beforeAll(async () => {
		const moduleFixture: TestingModule = await Test.createTestingModule({
			controllers: [TokenController],
			providers: [
				JwtAuthService,
				{
					provide: JwtService,
					useValue: {
						sign: jest.fn().mockReturnValue('signed-token'),
						verify: jest.fn().mockReturnValue({ userId: 1 })
					}
				}
			]
		}).compile()

		app = moduleFixture.createNestApplication()
		await app.init()
	})

	afterAll(async () => {
		await app.close()
	})

	it('GET /token deve retornar um token', async () => {
		await request(app.getHttpServer())
			.get('/token')
			.expect(200)
			.expect((res) => {
				expect(res.body).toHaveProperty('token')
				expect(typeof res.body.token).toBe('string')
			})
	})
})
