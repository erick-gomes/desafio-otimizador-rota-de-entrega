import { Controller, Post, Get, Param, Body, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { JwtAuthGuard } from './jwt-auth.guard';
import { UseGuards } from '@nestjs/common';

@Controller('pontos')
@UseGuards(JwtAuthGuard)
export class PontosController {
  constructor(@Inject('PONTOS_SERVICE') private readonly client: ClientProxy) {}

  @Post()
  async createPonto(@Body() data: any) {
    return this.client.send('create-ponto', data);
  }

  @Get(':id')
  async getPonto(@Param('id') id: string) {
    return this.client.send('get-ponto', id);
  }
}
