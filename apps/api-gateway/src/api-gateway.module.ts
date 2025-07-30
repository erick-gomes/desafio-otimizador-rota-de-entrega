import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ApiGatewayController } from './api-gateway.controller';
import { RotasController } from './rotas.controller';
import { HealthController } from './health.controller'; 
import { ClientProxyFactory, Transport } from '@nestjs/microservices';
import {
  POINTS_SERVICE,
  ROUTE_OPTIMIZATION_SERVICE
} from './microservices.constants';

import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';

@Module({
  imports: [
    ThrottlerModule.forRoot({
      ttl: 60,
      limit: 10,
    }),
    HttpModule,
  ],
  controllers: [
    ApiGatewayController,
    RotasController,
    HealthController, 
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
    {
      provide: POINTS_SERVICE,
      useFactory: () =>
        ClientProxyFactory.create({
          transport: Transport.TCP,
          options: { host: 'localhost', port: 4001 },
        }),
    },
    {
      provide: ROUTE_OPTIMIZATION_SERVICE,
      useFactory: () =>
        ClientProxyFactory.create({
          transport: Transport.TCP,
          options: { host: 'localhost', port: 4002 },
        }),
    },
  ],
})
export class ApiGatewayModule {}
