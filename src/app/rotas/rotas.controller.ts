import {
	Controller,
	Delete,
	Get,
	HttpCode,
	HttpStatus,
	Param,
	Query,
	UsePipes,
	ValidationPipe
} from '@nestjs/common'
import { RotaService } from './rotas.service'
import { seconds, Throttle } from '@nestjs/throttler'
import { EncontrarRotaDto } from './dtos/get-rota.dto'
import { DeleteRotaDto } from './dtos/delete-rota.dto'
import { HistoricoRotasQueryDto } from './dtos/historico-rotas-query.dto'
import { HistoricoRotaResponse } from './rotas.entity'

enum rotaRecurso {
	rotas = 'rotas',
	rota = 'rota'
}

@Controller('')
export class RotaController {
	constructor(private rotaService: RotaService) {}
	@Get(`${rotaRecurso.rotas}/historico`)
	async getHistoricoRotas(
		@Query(new ValidationPipe()) query: HistoricoRotasQueryDto
	): Promise<HistoricoRotaResponse[]> {
		const rotas = await this.rotaService.getHistoricoRotas(query)
		return rotas
	}
	@UsePipes(new ValidationPipe())
	@Throttle({ default: { ttl: seconds(60), limit: 10 } })
	@Get(`${rotaRecurso.rota}/:pontosId`)
	async encontrarRota(@Param() params: EncontrarRotaDto) {
		const { pontosId } = params
		const { ordemRota, distanciaTotal, id } =
			await this.rotaService.calcularMelhorRotaDeEntrega({
				pontosId
			})
		return {
			id,
			message: 'Rota de entrega encontrada com sucesso.',
			ordemRota,
			distanciaTotal
		}
	}

	@UsePipes(new ValidationPipe())
	@HttpCode(HttpStatus.NO_CONTENT)
	@Delete(`${rotaRecurso.rota}/:id`)
	async deletarRota(@Param() params: DeleteRotaDto) {
		await this.rotaService.deletarRota({
			id: params.id
		})
	}
}
