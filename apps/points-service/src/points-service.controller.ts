import { Controller, Get } from '@nestjs/common'
import { MessagePattern } from '@nestjs/microservices'
import { PointsServiceService } from './points-service.service'

@Controller()
export class PointsServiceController {
	constructor(private readonly pointsServiceService: PointsServiceService) {}

	@Get()
	getHello(): string {
		return this.pointsServiceService.getHello()
	}

	@MessagePattern({ cmd: 'get_points' })
	getPoints(): any {
		return [
			{ id: 1, name: 'Ponto A' },
			{ id: 2, name: 'Ponto B' }
		]
	}
}
