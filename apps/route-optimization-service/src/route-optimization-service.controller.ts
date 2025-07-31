import { Controller } from '@nestjs/common'
import { MessagePattern, Payload } from '@nestjs/microservices'
import { RouteOptimizationServiceService } from './route-optimization-service.service'
import { BuscarRotaResponse } from '@app/common/contracts/api-gateway.contract'
import { EncontrarRotaDto } from '@app/common/dtos/route-optimization-service/get-rota.dto'
import { UsePipes, ValidationPipe } from '@nestjs/common'

@Controller()
export class RouteOptimizationServiceController {
	constructor(
		private readonly routeOptimizationServiceService: RouteOptimizationServiceService
	) {}

	@UsePipes(new ValidationPipe())
	@MessagePattern({ cmd: 'otimizar-rota' })
	async otimizarRota(
		@Payload() dto: EncontrarRotaDto
	): Promise<BuscarRotaResponse> {
		const { pontosId } = dto
		const { ordemRota, distanciaTotal } =
			await this.routeOptimizationServiceService.calcularMelhorRotaDeEntrega({
				pontosId
			})
		return {
			pontosId,
			message: 'Rota de entrega encontrada com sucesso.',
			ordemRota,
			distanciaTotal
		}
	}
}
