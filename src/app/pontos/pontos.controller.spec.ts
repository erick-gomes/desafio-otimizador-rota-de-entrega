import { Test, type TestingModule } from '@nestjs/testing'
import { PontosController } from './pontos.controller'
import { PontoService } from './pontos.service'
import { JwtAuthGuard } from '../token/jwt-auth.guard'

describe('PontosController', () => {
	let controller: PontosController

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			controllers: [PontosController],
			providers: [
				{
					provide: PontoService,
					useValue: {
						lerPontos: jest.fn(),
						salvarPontos: jest.fn()
					}
				}
			]
		})
			.overrideGuard(JwtAuthGuard)
			.useValue({ canActivate: jest.fn(() => true) })
			.compile()

		controller = module.get<PontosController>(PontosController)
	})

	it('should be defined', () => {
		expect(controller).toBeDefined()
	})
})
