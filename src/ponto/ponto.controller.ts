import { Controller, Get, NotFoundException, Param } from '@nestjs/common'
import { MongoosePontosRepository } from 'src/repositories/mongoose/MongoosePontosRepository'
import { PontoNotFoundError } from 'src/useCases/errors/ponto-notfound.error'
import { LerPontoUseCase } from 'src/useCases/LerPontoUseCase'

@Controller('pontos')
export class PontoController {
	@Get(':id')
	async lerPonto(@Param('id') id: string) {
		try {
			const useCase = new LerPontoUseCase(new MongoosePontosRepository())
			const response = await useCase.execute({
				id,
			})
			return {
				ponto: {
					id: response.id,
					x: response.x,
					y: response.y,
				},
			}
		} catch (error) {
			if (error instanceof PontoNotFoundError) {
				throw new NotFoundException(error.message)
			}
		}
	}
}
