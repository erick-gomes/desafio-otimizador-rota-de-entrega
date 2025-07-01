import { Controller, Get, NotFoundException, Param } from '@nestjs/common'
import { RotaService } from '../rota/rotas.service'
import { RotaNotFoundError } from 'src/useCases/errors/rota-notfound.error'

@Controller('rota')
export class RotaController {
	constructor(private rotaService: RotaService) {}
	@Get(':id')
	async encontrarRota(@Param('id') id: string) {
		try {
			const { ordemRota, distanciaTotal } =
				await this.rotaService.calcularMelhorRotaDeEntrega({
					id
				})
			return {
				message: 'Rota de entrega encontrada com sucesso.',
				ordemRota,
				distanciaTotal
			}
		} catch (error) {
			if (error instanceof RotaNotFoundError) {
				throw new NotFoundException(error.message)
			}
		}
	}
}
