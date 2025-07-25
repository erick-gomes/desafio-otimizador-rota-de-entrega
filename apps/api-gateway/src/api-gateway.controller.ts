import { Controller, Get, Inject } from '@nestjs/common'
import { ApiGatewayService } from './api-gateway.service'
import { ClientProxy } from '@nestjs/microservices'
import {
	POINTS_SERVICE,
	ROUTE_OPTIMIZATION_SERVICE
} from './microservices.constants'

@Controller()
export class ApiGatewayController {
	constructor(
		private readonly apiGatewayService: ApiGatewayService,
		@Inject(POINTS_SERVICE) private readonly pointsServiceClient: ClientProxy,
		@Inject(ROUTE_OPTIMIZATION_SERVICE)
		private readonly routeOptimizationServiceClient: ClientProxy
	) {}

	@Get()
	getHello(): string {
		return this.apiGatewayService.getHello()
	}

	@Get('points')
	async getPoints(): Promise<any> {
		return this.pointsServiceClient.send({ cmd: 'get_points' }, {})
	}

	@Get('optimize')
	async optimizeRoute(): Promise<any> {
		return this.routeOptimizationServiceClient.send(
			{ cmd: 'optimize_route' },
			{}
		)
	}
}
