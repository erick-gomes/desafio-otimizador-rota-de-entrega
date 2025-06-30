import { Test, type TestingModule } from '@nestjs/testing'
import { PontoController } from './ponto.controller'

describe('PontosController', () => {
	let controller: PontoController

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			controllers: [PontoController],
		}).compile()

		controller = module.get<PontoController>(PontoController)
	})

	it('should be defined', () => {
		expect(controller).toBeDefined()
	})
})
