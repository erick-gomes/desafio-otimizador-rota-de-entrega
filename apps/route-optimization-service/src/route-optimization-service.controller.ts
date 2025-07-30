import { Controller } from '@nestjs/common'
import { MessagePattern, Payload } from '@nestjs/microservices'
import { RouteOptimizationServiceService } from './route-optimization-service.service'
import { EncontrarRotaDto } from '@app/common/dtos/route-optimization-service/get-rota.dto'

@Controller()
export class RouteOptimizationServiceController {
	constructor(
		private readonly routeOptimizationServiceService: RouteOptimizationServiceService
	) {}

	@MessagePattern('otimizar-rota')
	async otimizarRota(@Payload() pontos: EncontrarRotaDto) {
		const { pontosId } = pontos
		const { ordemRota, distanciaTotal, id } =
			await this.routeOptimizationServiceService.calcularMelhorRotaDeEntrega({
				pontosId
			})
		return {
			id,
			message: 'Rota de entrega encontrada com sucesso.',
			ordemRota,
			distanciaTotal
		}
	}
}
