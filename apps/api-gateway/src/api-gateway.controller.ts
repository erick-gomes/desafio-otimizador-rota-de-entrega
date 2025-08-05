import {
	Body,
	Controller,
	Get,
	Inject,
	Logger,
	Param,
	ParseArrayPipe,
	Post,
	UsePipes,
	ValidationPipe
} from '@nestjs/common'
import { ClientProxy } from '@nestjs/microservices'
import {
	POINTS_SERVICE,
	ROUTE_OPTIMIZATION_SERVICE
} from './microservices.constants'
import { LerPontosDto } from './dtos/get-pontos.dto'
import {
	BuscarPontosRequest,
	BuscarPontosResponse,
	CriarPontosRequest,
	CriarPontosResponse,
	BuscarRotaRequest,
	BuscarRotaResponse
} from '@app/common/contracts/api-gateway.contract'
import { firstValueFrom } from 'rxjs'
import { ArrayMinSizePipe } from './pipes/array-min-size.pipe'
import { CreatePontoDto } from './dtos/create-ponto.dto'

@Controller()
export class ApiGatewayController {
	private readonly logger = new Logger(ApiGatewayController.name)
	constructor(
		@Inject(POINTS_SERVICE)
		private readonly pointsServiceClient: ClientProxy,

		@Inject(ROUTE_OPTIMIZATION_SERVICE)
		private readonly routeOptimizationServiceClient: ClientProxy
	) {}

	// GET /pontos/:id
	@UsePipes(new ValidationPipe())
	@Get('pontos/:id')
	async getPontoPorId(@Param() params: LerPontosDto) {
		this.logger.log('GET /pontos/:id chamado')
		try {
			const { id } = params
			const conjuntoDePontosObserver = this.pointsServiceClient.send<
				BuscarPontosResponse,
				BuscarPontosRequest
			>({ cmd: 'ler-pontos' }, { id })
			const conjuntoDePontos = await firstValueFrom(conjuntoDePontosObserver)
			return conjuntoDePontos
		} catch (error) {
			this.logger.error('Erro ao buscar ponto por id', error)
			throw error
		}
	}

	// POST /pontos
	@UsePipes(
		new ArrayMinSizePipe(1),
		new ParseArrayPipe({
			whitelist: true,
			forbidNonWhitelisted: true,
			items: CreatePontoDto
		})
	)
	@Post('pontos')
	async salvarPontos(@Body() body: CreatePontoDto[]) {
		this.logger.log('POST /pontos chamado')
		try {
			const conjuntoDePontosObserver = this.pointsServiceClient.send<
				CriarPontosResponse,
				CriarPontosRequest
			>({ cmd: 'salvar-pontos' }, { pontos: body })
			const response = await firstValueFrom(conjuntoDePontosObserver)
			return response
		} catch (error) {
			this.logger.error('Erro ao salvar pontos', error)
			throw error
		}
	}

	// GET /rota/:id
	@UsePipes(new ValidationPipe())
	@Get('rota/:id')
	async calcularRota(@Param() params: LerPontosDto) {
		this.logger.log('GET /rota/:id chamado')
		try {
			const { id } = params
			const rotaOtimizadaObserver = this.routeOptimizationServiceClient.send<
				BuscarRotaResponse,
				BuscarRotaRequest
			>({ cmd: 'otimizar-rota' }, { pontosId: id })
			const rotaOtimizada = await firstValueFrom(rotaOtimizadaObserver)
			return rotaOtimizada
		} catch (error) {
			this.logger.error('Erro ao calcular rota', error)
			throw error
		}
	}
}
