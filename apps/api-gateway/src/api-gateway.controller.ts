import {
	Controller,
	Get,
	Inject,
	Param,
	UsePipes,
	ValidationPipe
} from '@nestjs/common'
import { ClientProxy } from '@nestjs/microservices'
import {
	POINTS_SERVICE,
	ROUTE_OPTIMIZATION_SERVICE
} from './microservices.constants'
import { LerPontosDto } from './dtos/get-pontos.dto'
import { firstValueFrom } from 'rxjs'

@Controller()
export class ApiGatewayController {
	constructor(
		@Inject(POINTS_SERVICE) private readonly pointsServiceClient: ClientProxy,
		@Inject(ROUTE_OPTIMIZATION_SERVICE)
		private readonly routeOptimizationServiceClient: ClientProxy
	) {}

	@UsePipes(new ValidationPipe())
	@Get(':id')
	async lerPontos(@Param() params: LerPontosDto) {
		const { id } = params
		const conjuntoDePontosObserver = this.pointsServiceClient.send<
			{ id: string; pontos: Array<{ id: string; x: number; y: number }> },
			LerPontosDto
		>({ cmd: 'get_points' }, { id })
		const conjuntoDePontos = await firstValueFrom(conjuntoDePontosObserver)
		return {
			id: conjuntoDePontos.id,
			pontos: conjuntoDePontos.pontos.map((ponto) => ({
				id: ponto.id.toString(),
				x: ponto.x,
				y: ponto.y
			}))
		}
	}
}
