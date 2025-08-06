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
	ValidationPipe,
	UseGuards
} from '@nestjs/common'
import { JwtAuthGuard } from './token/jwt-auth.guard'
import { TokenService } from './token/token.service'
import { ClientProxy } from '@nestjs/microservices'
import {
	POINTS_SERVICE,
	ROUTE_OPTIMIZATION_SERVICE
} from './microservices.constants'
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
import {
	ApiOperation,
	ApiResponse,
	ApiTags,
	ApiParam,
	ApiBody
} from '@nestjs/swagger'
import { CreatePontoDto } from '@app/common/dtos/points-service/create-ponto.dto'
import { LerPontosDto } from '@app/common/dtos/points-service/get-pontos.dto'
import { EncontrarRotaDto } from '@app/common/dtos/route-optimization-service/get-rota.dto'

@ApiTags('API Gateway')
@Controller()
export class ApiGatewayController {
	private readonly logger = new Logger(ApiGatewayController.name)
	constructor(
		@Inject(POINTS_SERVICE)
		private readonly pointsServiceClient: ClientProxy,

		@Inject(ROUTE_OPTIMIZATION_SERVICE)
		private readonly routeOptimizationServiceClient: ClientProxy,

		private readonly tokenService: TokenService
	) {}

	@ApiOperation({ summary: 'Autenticar usuário e obter JWT' })
	@ApiBody({
		description: 'Credenciais do usuário',
		schema: {
			type: 'object',
			properties: {
				username: { type: 'string', example: 'admin' },
				password: { type: 'string', example: 'admin' }
			},
			required: ['username', 'password']
		}
	})
	@ApiResponse({
		status: 201,
		description: 'JWT gerado com sucesso.',
		schema: {
			example: {
				access_token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
			}
		}
	})
	@ApiResponse({
		status: 401,
		description: 'Credenciais inválidas.'
	})
	@Post('auth/login')
	async login(@Body() body: { username: string; password: string }) {
		return this.tokenService.login(body)
	}

	@ApiOperation({ summary: 'Buscar conjunto de pontos por ID' })
	@ApiParam({
		name: 'id',
		description: 'ID do conjunto de pontos',
		type: String,
		example: '64c5e7b2f1a2b3c4d5e6f7a8'
	})
	@ApiResponse({
		status: 200,
		description: 'Conjunto de pontos retornado com sucesso.',
		examples: {
			sucesso: {
				summary: 'Exemplo de resposta',
				value: {
					id: '6841ec4e4860c6984b0bade9',
					x: 0,
					y: 0
				}
			}
		}
	})
	@ApiResponse({
		status: 404,
		description: 'Conjunto de pontos não encontrado.',
		examples: {
			erro: {
				summary: 'Exemplo de erro',
				value: {
					statusCode: 404,
					message: 'Conjunto de pontos não encontrado.'
				}
			}
		}
	})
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

	@ApiOperation({ summary: 'Salvar um conjunto de pontos' })
	@ApiBody({
		description: 'Array de pontos a serem salvos',
		examples: {
			ExemploArray: {
				summary: 'Exemplo de array de pontos',
				value: [
					{ x: 0, y: 0 },
					{ x: 10, y: 5 },
					{ x: 5, y: 12 },
					{ x: 8, y: 3 },
					{ x: 2, y: 8 }
				]
			}
		}
	})
	@ApiResponse({
		status: 201,
		description: 'Conjunto de pontos salvo com sucesso.',
		examples: {
			sucesso: {
				summary: 'Exemplo de resposta',
				value: {
					message: 'Pontos cadastrados com sucesso.',
					id: '6841ec4e4860c6984b0badef',
					ids: [
						'6841ec4e4860c6984b0bade9',
						'6841ec4e4860c6984b0badea',
						'6841ec4e4860c6984b0badeb',
						'6841ec4e4860c6984b0badec',
						'6841ec4e4860c6984b0baded'
					]
				}
			}
		}
	})
	@ApiResponse({
		status: 400,
		description: 'Dados inválidos.',
		examples: {
			erro: {
				summary: 'Exemplo de erro',
				value: {
					statusCode: 400,
					message: 'Dados inválidos.'
				}
			}
		}
	})
	@UseGuards(JwtAuthGuard)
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

	@ApiOperation({ summary: 'Calcular rota otimizada para entrega' })
	@ApiParam({
		name: 'pontosId',
		description: 'ID do conjunto de pontos para otimização da rota',
		type: String,
		example: '64c5e7b2f1a2b3c4d5e6f7a8'
	})
	@ApiResponse({
		status: 200,
		description: 'Rota otimizada retornada com sucesso.',
		examples: {
			sucesso: {
				summary: 'Exemplo de resposta',
				value: {
					message: 'Rota de entrega encontrada com sucesso.',
					ordemRota: [
						'6841ec4e4860c6984b0bade9',
						'6841ec4e4860c6984b0baded',
						'6841ec4e4860c6984b0badeb',
						'6841ec4e4860c6984b0badea',
						'6841ec4e4860c6984b0badec'
					],
					distanciaTotal: 24.676963643024138
				}
			}
		}
	})
	@ApiResponse({
		status: 404,
		description: 'Conjunto de pontos não encontrado.',
		examples: {
			erro: {
				summary: 'Exemplo de erro',
				value: {
					statusCode: 404,
					message: 'Conjunto de pontos não encontrado.'
				}
			}
		}
	})
	@UseGuards(JwtAuthGuard)
	@UsePipes(new ValidationPipe())
	@Get('rota/:pontosId')
	async calcularRota(@Param() params: EncontrarRotaDto) {
		this.logger.log('GET /rota/:pontosId chamado')
		try {
			const { pontosId } = params
			const rotaOtimizadaObserver = this.routeOptimizationServiceClient.send<
				BuscarRotaResponse,
				BuscarRotaRequest
			>({ cmd: 'otimizar-rota' }, { pontosId })
			const rotaOtimizada = await firstValueFrom(rotaOtimizadaObserver)
			return rotaOtimizada
		} catch (error) {
			this.logger.error('Erro ao calcular rota', error)
			throw error
		}
	}
}
