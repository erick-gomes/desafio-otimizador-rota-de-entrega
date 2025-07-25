import { Controller, Get } from '@nestjs/common';
import { RouteOptimizationServiceService } from './route-optimization-service.service';

@Controller()
export class RouteOptimizationServiceController {
  constructor(private readonly routeOptimizationServiceService: RouteOptimizationServiceService) {}

  @Get()
  getHello(): string {
    return this.routeOptimizationServiceService.getHello();
  }
}
