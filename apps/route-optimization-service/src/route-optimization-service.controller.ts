import { Controller, Get } from '@nestjs/common'
import { MessagePattern } from '@nestjs/microservices'
import { RouteOptimizationServiceService } from './route-optimization-service.service'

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
	optimizeRoute(): any {
		return { optimized: true, route: ['Ponto A', 'Ponto B'] }
	}
}
