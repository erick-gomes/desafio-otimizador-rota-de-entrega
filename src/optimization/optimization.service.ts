import { Injectable } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';

@Injectable()
export class OptimizationService {
  @MessagePattern({ cmd: 'optimize_route' })
  optimizeRoute(data: any) {
    // Lógica futura de otimização vai aqui
    return { route: [], distance: 0 };
  }
}
