import { Controller, Get, NotFoundException, Param, Post } from '@nestjs/common'
import { PontoNotFoundError } from 'src/useCases/errors/ponto-notfound.error'
import { PontoService } from './pontos.service'

@Controller('pontos')
export class PontosController {
	constructor(private pontoService: PontoService) {}
	@Get(':id')
	async lerPonto(@Param('id') id: string) {
		try {
			const response = await this.pontoService.lerPonto({
				id
			})
			return {
				ponto: {
					id: response.id,
					x: response.x,
					y: response.y
				}
			}
		} catch (error) {
			if (error instanceof PontoNotFoundError) {
				throw new NotFoundException(error.message)
			}
		}
	}
	@Post()
	async salvarPontos() {}
}
