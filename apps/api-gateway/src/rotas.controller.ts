import { Controller, Get } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { lastValueFrom } from 'rxjs';

@Controller('rotas')
export class RotasController {
  constructor(private readonly httpService: HttpService) {}

  @Get()
  async getRotas() {
    try {
      const response = await lastValueFrom(
        this.httpService.get('http://rotas-service:3002/rotas')
      );
      return response.data;
    } catch (error) {
      console.error('Erro ao buscar rotas:', error?.message || error);
      return { error: 'Erro ao buscar rotas no microserviço' };
    }
  }
}
