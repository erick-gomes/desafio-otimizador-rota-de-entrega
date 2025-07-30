import {
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Query,
  UseGuards,
  UsePipes,
  ValidationPipe
} from '@nestjs/common';
import { RotaService } from './rotas.service';
import { Throttle } from '@nestjs/throttler';
import { EncontrarRotaDto } from './dtos/get-rota.dto';
import { DeleteRotaDto } from './dtos/delete-rota.dto';
import { HistoricoRotasQueryDto } from './dtos/historico-rotas-query.dto';
import { JwtAuthGuard } from '../token/jwt-auth.guard';

enum rotaRecurso {
  rotas = 'rotas',
  rota = 'rota'
}

@Controller('')
export class RotaController {
  constructor(private rotaService: RotaService) {}

  @Get(`${rotaRecurso.rotas}/historico`)
  async getHistoricoRotas(
    @Query(new ValidationPipe()) query: HistoricoRotasQueryDto
  ) {
    const rotas = await this.rotaService.getHistoricoRotas(query);
    return rotas.map((rota) => ({
      id: rota.id,
      pontosId: rota.pontosId,
      ordemRota: rota.ordemRota,
      distanciaTotal: rota.distanciaTotal,
      createdAt: rota.createdAt
    }));
  }

  @UsePipes(new ValidationPipe())
  @Throttle(60, 10) // 10 requisições por 60 segundos
  @UseGuards(JwtAuthGuard)
  @Get(`${rotaRecurso.rota}/:pontosId`)
  async encontrarRota(@Param() params: EncontrarRotaDto) {
    const { pontosId } = params;
    const { ordemRota, distanciaTotal, id } =
      await this.rotaService.calcularMelhorRotaDeEntrega({
        pontosId
      });

    return {
      id,
      message: 'Rota de entrega encontrada com sucesso.',
      ordemRota,
      distanciaTotal
    };
  }

  @UsePipes(new ValidationPipe())
  @HttpCode(HttpStatus.NO_CONTENT)
  @UseGuards(JwtAuthGuard)
  @Delete(`${rotaRecurso.rota}/:id`)
  async deletarRota(@Param() params: DeleteRotaDto) {
    await this.rotaService.deletarRota({
      id: params.id
    });
  }
}
