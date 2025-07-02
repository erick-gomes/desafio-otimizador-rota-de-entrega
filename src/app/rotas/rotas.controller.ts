import {
	Controller,
	Get,
	Param,
	UsePipes,
	ValidationPipe
} from '@nestjs/common'
import { RotaService } from './rotas.service'
import { seconds, Throttle } from '@nestjs/throttler'
import { EncontrarRotaDto } from './dtos/get-rota.dto'

@Controller('rotas')
export class RotaController {
	constructor(private rotaService: RotaService) {}
	@UsePipes(new ValidationPipe())
	@Throttle({ default: { ttl: seconds(60), limit: 10 } })
	@Get(':id')
	async encontrarRota(@Param() params: EncontrarRotaDto) {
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
	}
}
