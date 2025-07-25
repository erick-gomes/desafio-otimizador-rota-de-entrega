import { Module } from '@nestjs/common';
import { PointsServiceController } from './points-service.controller';
import { PointsServiceService } from './points-service.service';

@Module({
  imports: [],
  controllers: [PointsServiceController],
  providers: [PointsServiceService],
})
export class PointsServiceModule {}
