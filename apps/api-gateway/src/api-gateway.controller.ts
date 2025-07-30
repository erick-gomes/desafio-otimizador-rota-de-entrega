import {
  Body,
  Controller,
  Get,
  Inject,
  Param,
  ParseArrayPipe,
  Post,
  UsePipes,
  ValidationPipe
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import {
  POINTS_SERVICE,
  ROUTE_OPTIMIZATION_SERVICE
} from './microservices.constants';
import { LerPontosDto } from './dtos/get-pontos.dto';
import { firstValueFrom } from 'rxjs';
import { ArrayMinSizePipe } from './pipes/array-min-size.pipe';
import { CreatePontoDto } from './dtos/create-ponto.dto';

@Controller()
export class ApiGatewayController {
  constructor(
    @Inject(POINTS_SERVICE)
    private readonly pointsServiceClient: ClientProxy,

    @Inject(ROUTE_OPTIMIZATION_SERVICE)
    private readonly routeOptimizationServiceClient: ClientProxy
  ) {}

  // GET /pontos/:id
  @UsePipes(new ValidationPipe())
  @Get('pontos/:id')
  async lerPontos(@Param() params: LerPontosDto) {
    const { id } = params;

    const conjuntoDePontosObserver = this.pointsServiceClient.send<
      { id: string; pontos: Array<{ id: string; x: number; y: number }> },
      LerPontosDto
    >({ cmd: 'get_points' }, { id });

    const conjuntoDePontos = await firstValueFrom(conjuntoDePontosObserver);

    return {
      id: conjuntoDePontos.id,
      pontos: conjuntoDePontos.pontos.map((ponto) => ({
        id: ponto.id.toString(),
        x: ponto.x,
        y: ponto.y
      }))
    };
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
    const conjuntoDePontosObserver = this.pointsServiceClient.send<
      { id: string; ids: string[] },
      { pontos: CreatePontoDto[] }
    >({ cmd: 'create_points' }, { pontos: body });

    const { id, ids } = await firstValueFrom(conjuntoDePontosObserver);

    return {
      message: 'Pontos cadastrados com sucesso.',
      id,
      ids
    };
  }

  // GET /rota/:id
  @UsePipes(new ValidationPipe())
  @Get('rota/:id')
  async calcularRota(@Param() params: LerPontosDto) {
    const { id } = params;

    const rotaOtimizadaObserver = this.routeOptimizationServiceClient.send<
      { rota: Array<{ x: number; y: number }>; distancia: number },
      { id: string }
    >({ cmd: 'optimize_route' }, { id });

    const rotaOtimizada = await firstValueFrom(rotaOtimizadaObserver);

    return {
      message: 'Rota otimizada calculada com sucesso.',
      rota: rotaOtimizada.rota,
      distanciaTotal: rotaOtimizada.distancia
    };
  }
}
