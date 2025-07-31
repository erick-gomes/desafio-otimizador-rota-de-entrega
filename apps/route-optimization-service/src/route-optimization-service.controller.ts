import { Controller, Get } from '@nestjs/common'
import { MessagePattern, Payload } from '@nestjs/microservices'
import { RouteOptimizationServiceService } from './route-optimization-service.service'
import {
	BuscarRotaRequest,
	BuscarRotaResponse
} from '@app/common/contracts/api-gateway.contract'

@Controller()
export class RouteOptimizationServiceController {
	constructor(
		private readonly routeOptimizationServiceService: RouteOptimizationServiceService
	) {}

	@Get()
	getHello(): string {
		return this.routeOptimizationServiceService.getHello()
	}

	@MessagePattern({ cmd: 'optimize_route' })
	optimizeRoute(@Payload() payload: BuscarRotaRequest): BuscarRotaResponse {
		// Exemplo de resposta
		return {
			id: payload.id,
			ordemRota: ['Ponto A', 'Ponto B'],
			distanciaTotal: 10,
			message: 'Rota otimizada calculada com sucesso.'
		}
	}
}
