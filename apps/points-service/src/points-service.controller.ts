import { Controller, Get } from '@nestjs/common';
import { PointsServiceService } from './points-service.service';

@Controller()
export class PointsServiceController {
  constructor(private readonly pointsServiceService: PointsServiceService) {}

  @Get()
  getHello(): string {
    return this.pointsServiceService.getHello();
  }
}
