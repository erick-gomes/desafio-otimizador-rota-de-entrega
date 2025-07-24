import { Controller, Get, Param, Inject, UseGuards } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { JwtAuthGuard } from './jwt-auth.guard';
import { Throttle } from '@nestjs/throttler';

@Controller('rota')
@UseGuards(JwtAuthGuard)
export class RotasController {
  constructor(@Inject('ROTAS_SERVICE') private readonly client: ClientProxy) {}

  @Get(':id')
  @Throttle(60, 10)
  async getRota(@Param('id') id: string) {
    return this.client.send('generate-rota', id);
  }
}
