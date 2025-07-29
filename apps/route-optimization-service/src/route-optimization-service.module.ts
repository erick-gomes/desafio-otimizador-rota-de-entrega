import { Module } from '@nestjs/common';
import { RouteOptimizationServiceController } from './route-optimization-service.controller';
import { RouteOptimizationServiceService } from './route-optimization-service.service';

@Module({
  imports: [],
  controllers: [RouteOptimizationServiceController],
  providers: [RouteOptimizationServiceService],
})
export class RouteOptimizationServiceModule {}
