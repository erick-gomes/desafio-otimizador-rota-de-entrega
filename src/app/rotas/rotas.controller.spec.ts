import { Test, type TestingModule } from '@nestjs/testing'
import { RotaController } from './rotas.controller'
import { RotaService } from './rotas.service'
import { JwtAuthGuard } from '../token/jwt-auth.guard'

describe('RotasController', () => {
	let controller: RotaController

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			controllers: [RotaController],
			providers: [
				{
					provide: RotaService,
					useValue: {
						getHistoricoRotas: jest.fn(),
						calcularMelhorRotaDeEntrega: jest.fn()
					}
				}
			]
		})
			.overrideGuard(JwtAuthGuard)
			.useValue({ canActivate: jest.fn(() => true) })
			.compile()

		controller = module.get<RotaController>(RotaController)
	})

	it('should be defined', () => {
		expect(controller).toBeDefined()
	})
})
