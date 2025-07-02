import { Controller, Get, NotFoundException, Param } from '@nestjs/common'
import { RotaService } from './rotas.service'
import { RotaNotFoundError } from 'src/errors/rota-notfound.error'
import { seconds, Throttle } from '@nestjs/throttler'
import { EncontrarRotaDto } from './dtos/get-rota.dto'

@Controller('rotas')
export class RotaController {
	constructor(private rotaService: RotaService) {}
	@Throttle({ default: { ttl: seconds(60), limit: 10 } })
	@Get(':id')
	async encontrarRota(@Param() params: EncontrarRotaDto) {
		try {
			const { id } = params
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
