import { Controller, Logger } from '@nestjs/common'
import { MessagePattern, Payload } from '@nestjs/microservices'
import { RouteOptimizationServiceService } from './route-optimization-service.service'
import { BuscarRotaResponse } from '@app/common/contracts/api-gateway.contract'
import { BuscarRotaRequest } from '@app/common/contracts/api-gateway.contract'
import { UsePipes, ValidationPipe } from '@nestjs/common'

@Controller()
export class RouteOptimizationServiceController {
	private readonly logger = new Logger(RouteOptimizationServiceController.name)
	constructor(
		private readonly routeOptimizationServiceService: RouteOptimizationServiceService
	) {}

	@UsePipes(new ValidationPipe())
	@MessagePattern({ cmd: 'otimizar-rota' })
	async otimizarRota(
		@Payload() dto: BuscarRotaRequest
	): Promise<BuscarRotaResponse> {
		this.logger.log('Handler otimizar-rota chamado')
		try {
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
		} catch (error) {
			this.logger.error('Erro no handler otimizar-rota', error)
			throw error
		}
	}
}
